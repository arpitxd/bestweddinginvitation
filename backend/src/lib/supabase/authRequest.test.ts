import { NextRequest } from 'next/server';
import { describe, expect, it } from 'vitest';
import { extractBearerToken } from './authRequest';

describe('extractBearerToken', () => {
  it('extracts token from Authorization Bearer header', () => {
    const req = new NextRequest('http://localhost:3001/api/checkout/create-order', {
      headers: { Authorization: 'Bearer abc.def.ghi' },
    });
    expect(extractBearerToken(req)).toBe('abc.def.ghi');
  });

  it('returns null when Authorization header is missing or non-Bearer', () => {
    const missing = new NextRequest('http://localhost:3001/api/checkout/create-order');
    const basic = new NextRequest('http://localhost:3001/api/checkout/create-order', {
      headers: { Authorization: 'Basic xyz' },
    });

    expect(extractBearerToken(missing)).toBeNull();
    expect(extractBearerToken(basic)).toBeNull();
  });
});
