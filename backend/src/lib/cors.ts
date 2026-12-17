import { NextResponse, type NextRequest } from 'next/server';
import { getCorsAllowedOrigins } from '@/lib/env';

const ALLOWED_METHODS = 'GET, POST, PUT, PATCH, DELETE, OPTIONS';
const ALLOWED_HEADERS = 'Content-Type, Authorization';

function matchesWildcardOrigin(pattern: string, origin: string): boolean {
  if (!pattern.includes('*')) {
    return pattern === origin;
  }

  try {
    const [schemePattern, hostPattern] = pattern.split('://');
    const parsedOrigin = new URL(origin);
    if (`${parsedOrigin.protocol.replace(':', '')}` !== schemePattern) {
      return false;
    }

    if (hostPattern?.startsWith('*.')) {
      const suffix = hostPattern.slice(1); // includes leading dot
      return parsedOrigin.hostname.endsWith(suffix);
    }
  } catch {
    return false;
  }

  return false;
}

export function resolveAllowedCorsOrigin(
  requestOrigin: string | null,
  allowedOrigins: string[] = getCorsAllowedOrigins()
): string | null {
  if (allowedOrigins.includes('*')) {
    return requestOrigin ?? '*';
  }

  if (!requestOrigin) {
    return null;
  }

  const normalized = requestOrigin.trim().replace(/\/+$/, '');
  const matched = allowedOrigins.some((pattern) =>
    matchesWildcardOrigin(pattern, normalized)
  );

  return matched ? normalized : null;
}

export function buildCorsHeaders(
  requestOrigin: string | null,
  allowedOrigins?: string[]
): Record<string, string> {
  const allowedOrigin = resolveAllowedCorsOrigin(requestOrigin, allowedOrigins);
  if (!allowedOrigin) {
    return {};
  }

  return {
    'Access-Control-Allow-Origin': allowedOrigin,
    'Access-Control-Allow-Methods': ALLOWED_METHODS,
    'Access-Control-Allow-Headers': ALLOWED_HEADERS,
    'Access-Control-Max-Age': '86400',
    Vary: 'Origin',
  };
}

export function applyCorsHeaders(
  response: NextResponse,
  request: NextRequest
): NextResponse {
  const headers = buildCorsHeaders(request.headers.get('origin'));
  for (const [key, value] of Object.entries(headers)) {
    response.headers.set(key, value);
  }
  return response;
}

export function handleCorsPreflight(request: NextRequest): NextResponse {
  const response = new NextResponse(null, { status: 204 });
  return applyCorsHeaders(response, request);
}
