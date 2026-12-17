import { describe, expect, it } from 'vitest';
import {
  isValidEmail,
  normalizeEmail,
  sanitizeRedirectPath,
} from '@/lib/auth/validation';

describe('auth validation utilities', () => {
  describe('normalizeEmail', () => {
    it('trims whitespace and lowercases email', () => {
      expect(normalizeEmail('  Priya.Sharma@Example.COM  ')).toBe(
        'priya.sharma@example.com'
      );
    });
  });

  describe('isValidEmail', () => {
    it('accepts valid email addresses', () => {
      expect(isValidEmail('planner@royalweddings.in')).toBe(true);
      expect(isValidEmail('  arjun+1@gmail.com ')).toBe(true);
    });

    it('rejects invalid email addresses', () => {
      expect(isValidEmail('')).toBe(false);
      expect(isValidEmail('not-an-email')).toBe(false);
      expect(isValidEmail('user@domain')).toBe(false);
      expect(isValidEmail('@example.com')).toBe(false);
    });
  });

  describe('sanitizeRedirectPath', () => {
    it('allows relative internal paths', () => {
      expect(sanitizeRedirectPath('/dashboard')).toBe('/dashboard');
      expect(sanitizeRedirectPath('/builder/123?tab=couple')).toBe(
        '/builder/123?tab=couple'
      );
    });

    it('falls back on empty or unsafe external redirect paths', () => {
      expect(sanitizeRedirectPath(undefined)).toBe('/dashboard');
      expect(sanitizeRedirectPath(null)).toBe('/dashboard');
      expect(sanitizeRedirectPath('https://evil.com')).toBe('/dashboard');
      expect(sanitizeRedirectPath('//evil.com/phish')).toBe('/dashboard');
      expect(sanitizeRedirectPath('javascript:alert(1)', '/login')).toBe('/login');
    });
  });
});
