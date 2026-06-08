import { NextRequest, NextResponse } from 'next/server';

export async function POST(req: NextRequest) {
  const secret = req.headers.get('CRON_SECRET') ?? req.headers.get('cron-secret');
  if (secret !== process.env.CRON_SECRET) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  const type = req.nextUrl.searchParams.get('type') ?? 'realtime';

  // TODO: Phase 1-C에서 ECOS/KOSIS 데이터를 가져와 KV에 캐싱하는 로직 구현
  return NextResponse.json({ ok: true, type, refreshedAt: new Date().toISOString() });
}
