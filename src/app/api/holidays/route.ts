export const runtime = 'edge';

import { NextRequest, NextResponse } from 'next/server';
import {
  getYearHolidays,
  fetchYearHolidaysFromApi,
  sameYearHolidays,
  HOLIDAY_RECHECK_INTERVAL_MS,
  type YearHoliday,
} from '@/lib/holiday-service';
import { getD1Client, IS_EDGE } from '@/lib/d1';
import { getStaticHolidaysForYear } from '@/lib/static-holidays';
import { getApiSession } from '@/lib/api-auth';

// GET /api/holidays - 获取年度节假日数据
// 前端日历渲染的数据源（仅登录用户可访问）
export async function GET(request: NextRequest) {
  try {
    const authResult = await getApiSession(request);

    if (!authResult.success || !authResult.userId) {
      return NextResponse.json(
        { success: false, error: '未授权访问' },
        { status: 401 }
      );
    }

    const { searchParams } = new URL(request.url);
    const year = parseInt(searchParams.get('year') || new Date().getFullYear().toString());
    const now = new Date();

    if (IS_EDGE) {
      const d1 = await getD1Client();

      const rows = await d1.all<{ date: string; name: string; isHoliday: number; createdAt: string }>(
        'SELECT date, name, isHoliday, createdAt FROM holidays WHERE year = ?',
        year
      );

      // 当年及未来年：可能是国务院发布前的推算缓存（timor 对未发布年份返回推算数据），
      // 限频对比外部 API：数据变化（官方发布）→ 覆盖；未变化 → 只刷新校验时间；API 失败 → 保持校验时间尽快重试
      if (rows.length > 0 && year >= now.getFullYear()) {
        const lastCheck = Math.max(...rows.map((r) => Date.parse(r.createdAt)));
        if (Number.isFinite(lastCheck) && now.getTime() - lastCheck >= HOLIDAY_RECHECK_INTERVAL_MS) {
          const apiData = await fetchYearHolidaysFromApi(year);

          if (apiData.length > 0) {
            if (!sameYearHolidays(apiData, rows)) {
              // 外部数据已更新（官方发布/安排调整）：覆盖缓存
              await d1.run('DELETE FROM holidays WHERE year = ?', year);
              for (const h of apiData) {
                await d1
                  .run(
                    'INSERT INTO holidays (id, date, name, isHoliday, year, createdAt) VALUES (?, ?, ?, ?, ?, ?)',
                    crypto.randomUUID(), h.date, h.name, h.isHoliday ? 1 : 0, year, now.toISOString()
                  )
                  .catch(() => {});
              }
            } else {
              // 推算数据未更新：刷新校验时间，到期后再查
              await d1.run('UPDATE holidays SET createdAt = ? WHERE year = ?', now.toISOString(), year);
            }

            return NextResponse.json({
              success: true,
              data: apiData.map((h) => ({ date: h.date, name: h.name, isHoliday: h.isHoliday })),
            });
          }
          // 外部 API 失败：不刷新校验时间（下次尽快重试），返回现有缓存
        }
      }

      if (rows.length > 0) {
        return NextResponse.json({
          success: true,
          data: rows.map((r) => ({ date: r.date, name: r.name, isHoliday: Boolean(r.isHoliday) })),
        });
      }

      // 数据库没有缓存：外部 API → 静态数据（兜底），均写入缓存
      let holidays: YearHoliday[] = await fetchYearHolidaysFromApi(year);

      if (holidays.length === 0) {
        const staticData = getStaticHolidaysForYear(year);
        if (staticData.length > 0) {
          holidays = staticData.map((h) => ({ date: h.date, name: h.name, isHoliday: h.isHoliday }));
        }
      }

      // 缓存到 D1
      for (const h of holidays) {
        await d1
          .run(
            'INSERT INTO holidays (id, date, name, isHoliday, year, createdAt) VALUES (?, ?, ?, ?, ?, ?)',
            crypto.randomUUID(), h.date, h.name, h.isHoliday ? 1 : 0, year, now.toISOString()
          )
          .catch(() => {});
      }

      return NextResponse.json({
        success: true,
        data: holidays.map((h) => ({ date: h.date, name: h.name, isHoliday: h.isHoliday })),
      });
    }

    const holidays = await getYearHolidays(year);

    // 转换为数组格式
    const holidayArray = Array.from(holidays.entries()).map(([date, info]) => ({
      date,
      name: info.name,
      isHoliday: info.isHoliday,
    }));

    return NextResponse.json({
      success: true,
      data: holidayArray,
    });
  } catch (error) {
    console.error('Get holidays error:', error);
    return NextResponse.json(
      { success: false, error: '获取节假日数据失败' },
      { status: 500 }
    );
  }
}
