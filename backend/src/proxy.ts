import { NextResponse, type NextRequest } from 'next/server';
import { applyCorsHeaders, handleCorsPreflight } from '@/lib/cors';

export function proxy(request: NextRequest) {
  if (request.method === 'OPTIONS') {
    return handleCorsPreflight(request);
  }

  const response = NextResponse.next();
  return applyCorsHeaders(response, request);
}

export const config = {
  matcher: ['/api/:path*'],
};
