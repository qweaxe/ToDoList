export const runtime = 'edge';

import { NextRequest, NextResponse } from 'next/server';
import { isAdmin } from '@/lib/admin';
import { getDb } from '@/lib/db';
import { getD1Client, IS_EDGE } from '@/lib/d1';
import { checkAndPreloadNextYear, fetchYearHolidaysFromApi, shouldPreloadNextYear, type YearHoliday } from '@/lib/holiday-service';
import { getStaticHolidaysForYear } from '@/lib/static-holidays';

/**
 * 节假日数据管理 API
 * GET /api/admin/holidays - 获取缓存状态
 * POST /api/admin/holidays - 刷新或预加载数据
 *
 * 生产（Edge）走原生 D1 SQL（不依赖 Prisma D1 adapter）；
 * 本地开发走 Prisma。
 */

// 获取指定年份节假日数据：外部 API → 静态数据兜底
async function fetchYearData(year: number): Promise<{ holidays: YearHoliday[]; source: 'api' | 'static' | 'none' }> {
  const apiData = await fetchYearHolidaysFromApi(year);
  if (apiData.length > 0) {
    return { holidays: apiData, source: 'api' };
  }

  const staticData = getStaticHolidaysForYear(year);
  if (staticData.length > 0) {
    return {
      holidays: staticData.map((h) => ({ date: h.date, name: h.name, isHoliday: h.isHoliday })),
      source: 'static',
    };
  }

  return { holidays: [], source: 'none' };
}

export async function GET() {
  try {
    const admin = await isAdmin();
    if (!admin) {
      return NextResponse.json(
        { success: false, error: '无权限访问' },
        { status: 403 }
      );
    }

    // 按年份统计缓存数据量
    const yearStats: Record<number, number> = {};

    if (IS_EDGE) {
      const d1 = await getD1Client();
      const rows = await d1.all<{ year: number; c: number }>(
        'SELECT year, COUNT(*) as c FROM holidays GROUP BY year ORDER BY year'
      );
      for (const r of rows) {
        yearStats[r.year] = r.c;
      }
    } else {
      const db = await getDb();
      const holidays = await db.holiday.findMany({
        select: {
          year: true,
        },
      });
      for (const h of holidays) {
        yearStats[h.year] = (yearStats[h.year] || 0) + 1;
      }
    }

    // 获取当前年份和下一年
    const currentYear = new Date().getFullYear();
    const nextYear = currentYear + 1;

    return NextResponse.json({
      success: true,
      data: {
        yearStats,
        currentYear,
        nextYear,
        hasCurrentYear: !!yearStats[currentYear],
        hasNextYear: !!yearStats[nextYear],
      },
    });
  } catch (error) {
    console.error('Get holiday stats error:', error);
    return NextResponse.json(
      { success: false, error: '获取节假日统计失败' },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    const admin = await isAdmin();
    if (!admin) {
      return NextResponse.json(
        { success: false, error: '无权限访问' },
        { status: 403 }
      );
    }

    const body = (await request.json()) as { action?: string; year?: number };
    const { action, year } = body;
    const now = new Date();

    // 强制刷新指定年份：外部 API → 静态兜底，整年覆盖
    // 注意：预载/缓存的可能是 timor 推算数据（官方未发布时），
    // 主路由 GET 的定期校验会在官方发布后自动修正
    if (action === 'refresh' && year) {
      const { holidays, source } = await fetchYearData(year);

      if (IS_EDGE) {
        const d1 = await getD1Client();
        await d1.run('DELETE FROM holidays WHERE year = ?', year);
        for (const h of holidays) {
          await d1
            .run(
              'INSERT INTO holidays (id, date, name, isHoliday, year, createdAt) VALUES (?, ?, ?, ?, ?, ?)',
              crypto.randomUUID(), h.date, h.name, h.isHoliday ? 1 : 0, year, now.toISOString()
            )
            .catch(() => {});
        }
      } else {
        const db = await getDb();
        await db.holiday.deleteMany({ where: { year } });
        for (const h of holidays) {
          await db.holiday
            .create({
              data: {
                date: h.date,
                name: h.name,
                isHoliday: h.isHoliday,
                year,
              },
            })
            .catch(() => {
              // 忽略重复键错误
            });
        }
      }

      const success = holidays.length > 0;
      return NextResponse.json({
        success,
        data: { success, count: holidays.length, source },
      });
    }

    // 预加载下一年数据（仅 10-12 月窗口）
    if (action === 'preload') {
      if (IS_EDGE) {
        if (!shouldPreloadNextYear()) {
          return NextResponse.json({ success: true, data: { checked: false, loaded: false } });
        }

        const d1 = await getD1Client();
        const nextYear = now.getFullYear() + 1;

        const existing = await d1.first<{ c: number }>(
          'SELECT COUNT(*) as c FROM holidays WHERE year = ?',
          nextYear
        );
        if ((existing?.c ?? 0) > 0) {
          return NextResponse.json({
            success: true,
            data: { checked: true, loaded: false, year: nextYear },
          });
        }

        const { holidays, source } = await fetchYearData(nextYear);
        const loaded = holidays.length > 0 && source !== 'none';

        for (const h of holidays) {
          await d1
            .run(
              'INSERT INTO holidays (id, date, name, isHoliday, year, createdAt) VALUES (?, ?, ?, ?, ?, ?)',
              crypto.randomUUID(), h.date, h.name, h.isHoliday ? 1 : 0, nextYear, now.toISOString()
            )
            .catch(() => {});
        }

        return NextResponse.json({
          success: true,
          data: { checked: true, loaded, year: nextYear },
        });
      }

      const result = await checkAndPreloadNextYear();
      return NextResponse.json({
        success: true,
        data: result,
      });
    }

    return NextResponse.json(
      { success: false, error: '无效的操作' },
      { status: 400 }
    );
  } catch (error) {
    console.error('Holiday admin action error:', error);
    return NextResponse.json(
      { success: false, error: '操作失败' },
      { status: 500 }
    );
  }
}
