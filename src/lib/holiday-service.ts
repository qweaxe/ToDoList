import { getDb } from './db';
import { getStaticHolidaysForYear } from './static-holidays';

// 年度节假日记录的统一形状（D1 路径 isHoliday 为 0/1，Prisma 路径为 boolean）
export interface YearHoliday {
  date: string;
  name: string;
  isHoliday: boolean;
}

// 主 API (timor.tech)，备选 API (ailcc.com)
const HOLIDAY_API_BASE_PRIMARY = 'https://timor.tech/api/holiday';
const HOLIDAY_API_BASE_FALLBACK = 'https://holiday.ailcc.com/api/holiday';

/**
 * 推算缓存的重新校验间隔：
 * timor 对"国务院尚未发布安排"的年份会返回按惯例推算的数据，
 * 官方发布后数据才会更新。当年及未来年的缓存每 7 天对比一次外部 API，
 * 数据变化（官方发布）时自动覆盖；未变化只刷新校验时间。
 * 往年数据已定案，不校验。
 */
export const HOLIDAY_RECHECK_INTERVAL_MS = 7 * 24 * 60 * 60 * 1000;

/**
 * 检查是否需要预加载下一年的节假日数据
 * 国务院一般在 10 月下旬到 12 月上旬发布下一年的安排
 */
export function shouldPreloadNextYear(): boolean {
  const now = new Date();
  const month = now.getMonth() + 1; // 1-12

  // 10月、11月、12月期间，预加载下一年的数据
  return month >= 10 && month <= 12;
}

/**
 * 对比两组年度节假日数据是否完全一致
 * （timor 发布新安排后数据内容会变化，以此检测"官方是否已发布"）
 */
export function sameYearHolidays(
  a: Array<{ date: string; name: string; isHoliday: boolean | number }>,
  b: Array<{ date: string; name: string; isHoliday: boolean | number }>
): boolean {
  if (a.length !== b.length) return false;
  const key = (h: { date: string; name: string; isHoliday: boolean | number }) =>
    `${h.date}\u0000${h.name}\u0000${h.isHoliday ? 1 : 0}`;
  const setA = new Set(a.map(key));
  return b.every((h) => setA.has(key(h)));
}

/**
 * 从 API 获取整年节假日信息
 * API 返回格式：{ code: 0, holiday: { "01-01": {...}, ... } }
 */
export async function fetchYearHolidaysFromApi(year: number): Promise<YearHoliday[]> {
  // 先尝试主 API
  try {
    const response = await fetch(`${HOLIDAY_API_BASE_PRIMARY}/year/${year}`, {
      headers: {
        'Accept': 'application/json',
      },
      signal: AbortSignal.timeout(10000), // 10秒超时
    });

    if (response.ok) {
      const data = await response.json() as { code?: number; holiday?: Record<string, { holiday: boolean; name: string; date: string }> };

      // API 返回格式：{ code: 0, holiday: { "01-01": {...}, ... } }
      if (data.code === 0 && data.holiday) {
        const holidays: YearHoliday[] = [];
        for (const [, value] of Object.entries(data.holiday)) {
          const h = value;
          holidays.push({
            date: h.date,
            name: h.name,
            isHoliday: h.holiday,
          });
        }
        return holidays;
      }
    }
  } catch (error) {
    console.error('Failed to fetch year holidays from primary API:', error);
  }

  // 主 API 失败，尝试备选 API
  try {
    const response = await fetch(`${HOLIDAY_API_BASE_FALLBACK}/year/${year}`, {
      headers: {
        'Accept': 'application/json',
      },
      signal: AbortSignal.timeout(10000), // 10秒超时
    });

    if (response.ok) {
      const data = await response.json() as { code?: number; holiday?: Record<string, { holiday: boolean; name: string; date: string }> };

      // API 返回格式：{ code: 0, holiday: { "01-01": {...}, ... } }
      if (data.code === 0 && data.holiday) {
        const holidays: YearHoliday[] = [];
        for (const [, value] of Object.entries(data.holiday)) {
          const h = value;
          holidays.push({
            date: h.date,
            name: h.name,
            isHoliday: h.holiday,
          });
        }
        return holidays;
      }
    }
  } catch (error) {
    console.error('Failed to fetch year holidays from fallback API:', error);
  }

  return [];
}

/**
 * 批量获取指定年份的所有节假日信息
 * 优先级：数据库缓存 → 外部 API → 静态数据（兜底）
 *
 * 当年及未来年的缓存数据每 HOLIDAY_RECHECK_INTERVAL_MS 对比一次外部 API：
 * timor 对未发布年份返回推算数据，官方发布后会更新——数据变化时自动覆盖（自愈），
 * 未变化只刷新校验时间；外部 API 失败时不刷新校验时间（尽快重试）。
 * 往年数据已定案，直接返回缓存。
 */
export async function getYearHolidays(year: number): Promise<Map<string, { isHoliday: boolean; name: string }>> {
  const db = await getDb();
  const now = new Date();
  const currentYear = now.getFullYear();

  // 先从数据库缓存查找
  const cached = await db.holiday.findMany({
    where: { year },
  });

  if (cached.length > 0) {
    // 当年及未来年：可能是国务院发布前的推算缓存，限频校验
    if (year >= currentYear) {
      const lastCheck = Math.max(...cached.map((h) => h.createdAt.getTime()));
      if (now.getTime() - lastCheck >= HOLIDAY_RECHECK_INTERVAL_MS) {
        const apiData = await fetchYearHolidaysFromApi(year);

        if (apiData.length > 0) {
          if (!sameYearHolidays(apiData, cached)) {
            // 外部数据已更新（官方发布/安排调整）：覆盖缓存
            await db.holiday.deleteMany({ where: { year } });
            for (const h of apiData) {
              await db.holiday
                .create({
                  data: { date: h.date, name: h.name, isHoliday: h.isHoliday, year },
                })
                .catch(() => {
                  // 忽略重复键错误
                });
            }

            const result = new Map<string, { isHoliday: boolean; name: string }>();
            for (const h of apiData) {
              result.set(h.date, { isHoliday: h.isHoliday, name: h.name });
            }

            // 后台异步检查下一年的数据（不阻塞当前请求）
            checkAndPreloadNextYear().catch(() => {});

            return result;
          }

          // 推算数据未更新：刷新校验时间，到期后再查
          await db.holiday.updateMany({
            where: { year },
            data: { createdAt: now },
          });
        }
        // 外部 API 失败：不刷新校验时间（下次尽快重试），返回现有缓存
      }
    }

    const result = new Map<string, { isHoliday: boolean; name: string }>();
    for (const h of cached) {
      result.set(h.date, {
        isHoliday: h.isHoliday,
        name: h.name,
      });
    }

    // 后台异步检查下一年的数据（不阻塞当前请求）
    checkAndPreloadNextYear().catch(() => {});

    return result;
  }

  // 数据库没有缓存，尝试从外部 API 获取
  let holidays = await fetchYearHolidaysFromApi(year);

  // 如果 API 获取失败，使用静态数据作为兜底
  if (holidays.length === 0) {
    const staticData = getStaticHolidaysForYear(year);
    if (staticData.length > 0) {
      holidays = staticData.map((h) => ({ date: h.date, name: h.name, isHoliday: h.isHoliday }));
    }
  }

  if (holidays.length > 0) {
    for (const h of holidays) {
      await db.holiday
        .create({
          data: { date: h.date, name: h.name, isHoliday: h.isHoliday, year },
        })
        .catch(() => {
          // 忽略重复键错误
        });
    }
  }

  // 后台异步检查下一年的数据
  checkAndPreloadNextYear().catch(() => {});

  const result = new Map<string, { isHoliday: boolean; name: string }>();
  for (const h of holidays) {
    result.set(h.date, { isHoliday: h.isHoliday, name: h.name });
  }

  return result;
}

/**
 * 后台检查并预加载下一年的节假日数据
 * 在 10-12 月期间，如果下一年的数据不可用，尝试从 API 获取
 * 获取成功后存入数据库，后续就不再重复调用
 *
 * 注意：预载的是 timor 的推算数据（官方未发布时），
 * 会被 getYearHolidays 的定期校验在官方发布后自动修正
 */
export async function checkAndPreloadNextYear(): Promise<{ checked: boolean; loaded: boolean; year?: number }> {
  // 只在 10-12 月期间检查
  if (!shouldPreloadNextYear()) {
    return { checked: false, loaded: false };
  }

  const nextYear = new Date().getFullYear() + 1;
  const db = await getDb();

  // 检查下一年是否已有数据
  const count = await db.holiday.count({
    where: { year: nextYear },
  });

  // 如果已有数据，跳过
  if (count > 0) {
    return { checked: true, loaded: false, year: nextYear };
  }

  // 没有数据，尝试从 API 获取
  console.log(`[Holiday] Checking next year holidays for ${nextYear}...`);
  const apiData = await fetchYearHolidaysFromApi(nextYear);

  if (apiData.length > 0) {
    // 存入数据库
    for (const h of apiData) {
      await db.holiday.create({
        data: {
          date: h.date,
          name: h.name,
          isHoliday: h.isHoliday,
          year: nextYear,
        },
      }).catch(() => {
        // 忽略重复键错误
      });
    }
    console.log(`[Holiday] Loaded ${apiData.length} holidays for year ${nextYear} from API`);
    return { checked: true, loaded: true, year: nextYear };
  }

  // API 也没有数据，使用静态数据（如果有的话）
  const staticData = getStaticHolidaysForYear(nextYear);
  if (staticData.length > 0) {
    for (const h of staticData) {
      await db.holiday.create({
        data: {
          date: h.date,
          name: h.name,
          isHoliday: h.isHoliday,
          year: nextYear,
        },
      }).catch(() => {
        // 忽略重复键错误
      });
    }
    console.log(`[Holiday] Loaded ${staticData.length} holidays for year ${nextYear} from static data`);
    return { checked: true, loaded: true, year: nextYear };
  }

  return { checked: true, loaded: false, year: nextYear };
}
