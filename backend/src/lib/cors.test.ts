import { describe, expect, it } from 'vitest';
import { buildCorsHeaders, resolveAllowedCorsOrigin } from './cors';

describe('CORS origin matching', () => {
  it('echoes exact matching origin and omits unknown origins', () => {
    const allowed = ['https://invite.example.com', 'http://localhost:3000'];

    expect(resolveAllowedCorsOrigin('https://invite.example.com', allowed)).toBe(
      'https://invite.example.com'
    );
    expect(resolveAllowedCorsOrigin('https://evil.example.com', allowed)).toBeNull();
  });

  it('supports wildcard subdomain patterns for Vercel preview URLs', () => {
    const allowed = ['https://*.vercel.app'];

    expect(
      resolveAllowedCorsOrigin('https://bestwedding-git-main.vercel.app', allowed)
    ).toBe('https://bestwedding-git-main.vercel.app');
    expect(
      resolveAllowedCorsOrigin('http://bestwedding-git-main.vercel.app', allowed)
    ).toBeNull();
  });

  it('builds CORS headers including Authorization for allowed origins', () => {
    const headers = buildCorsHeaders('https://invite.example.com', [
      'https://invite.example.com',
    ]);

    expect(headers['Access-Control-Allow-Origin']).toBe(
      'https://invite.example.com'
    );
    expect(headers['Access-Control-Allow-Headers']).toContain('Authorization');
  });
});
