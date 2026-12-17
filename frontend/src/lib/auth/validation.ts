const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function normalizeEmail(email: string): string {
  return email.trim().toLowerCase();
}

export function isValidEmail(email: string): boolean {
  const normalized = normalizeEmail(email);
  return normalized.length > 3 && EMAIL_REGEX.test(normalized);
}

/**
 * Prevents open-redirect vulnerabilities by allowing only relative app paths.
 */
export function sanitizeRedirectPath(
  nextPath: string | null | undefined,
  fallback = '/dashboard'
): string {
  if (!nextPath) {
    return fallback;
  }

  const trimmed = nextPath.trim();
  if (!trimmed.startsWith('/') || trimmed.startsWith('//')) {
    return fallback;
  }

  return trimmed;
}
