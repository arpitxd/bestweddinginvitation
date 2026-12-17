import { NextResponse } from 'next/server';
import { BRAND } from '@/lib/brand';

export function GET() {
  return NextResponse.json({
    ok: true,
    service: `${BRAND.name} Backend API`,
    health: '/api/health',
  });
}
