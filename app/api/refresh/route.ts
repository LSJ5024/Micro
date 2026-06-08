import { NextRequest, NextResponse } from 'next/server';

export async function POST(req: NextRequest) {
  const secret = req.headers.get('CRON_SECRET') ?? req.headers.get('cron-secret');
  if (secret !== process.env.CRON_SECRET) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  const type = req.nextUrl.searchParams.get('type') ?? 'daily';

  // Hobby 플랜은 크론을 1일 1회로 제한하므로 daily 크론에서 전체 지표를 갱신한다.
  // 환율/코스피 등 실시간성 데이터는 /api/indicators 요청 시점에 TTL 만료 여부를 확인해 온디맨드로 갱신한다.
  // TODO: Phase 1-C에서 ECOS/KOSIS 데이터를 가져와 KV에 캐싱하는 로직 구현
  return NextResponse.json({ ok: true, type, refreshedAt: new Date().toISOString() });
}
