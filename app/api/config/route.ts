import { NextRequest, NextResponse } from 'next/server';
import { getStoreConfig, updateStoreConfig, getNotificationLogs } from '@/lib/db';

export async function GET(req: NextRequest) {
  const config = getStoreConfig();
  const { searchParams } = new URL(req.url);
  if (searchParams.get('include_logs') === 'true') {
    const logs = getNotificationLogs();
    return NextResponse.json({ success: true, config, logs });
  }
  return NextResponse.json({ success: true, config });
}

export async function PUT(req: NextRequest) {
  try {
    const body = await req.json();
    const updated = updateStoreConfig(body);
    return NextResponse.json({ success: true, config: updated });
  } catch (error: any) {
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}
