const SLUG_REGEX = /^[a-z0-9](?:[a-z0-9-]{1,58}[a-z0-9])?$/;

/**
 * Normalizes a user-typed slug into a URL-safe lowercase hyphenated slug.
 */
export function sanitizeSlug(raw: string): string {
  return raw
    .toLowerCase()
    .trim()
    .replace(/['’]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/-{2,}/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 60);
}

export function isValidSlugFormat(slug: string): boolean {
  return SLUG_REGEX.test(slug);
}

/**
 * Generates a clean unique starter slug for newly created draft invitations.
 */
export function generateStarterSlug(coupleBase = 'celebration'): string {
  const cleanBase = sanitizeSlug(coupleBase) || 'celebration';
  const suffix = Math.random().toString(36).slice(2, 7);
  return `${cleanBase.slice(0, 40)}-${suffix}`;
}
