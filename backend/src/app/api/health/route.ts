import { NextResponse } from 'next/server';
import { BRAND } from '@/lib/brand';
import { isSupabaseConfigured } from '@/lib/env';

export function GET() {
  return NextResponse.json({
    ok: true,
    service: `${BRAND.name} Backend API`,
    supabaseConfigured: isSupabaseConfigured(),
    timestamp: new Date().toISOString(),
  });
}
