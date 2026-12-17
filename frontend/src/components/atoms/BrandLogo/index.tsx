'use client';

import { BRAND } from '@/lib/brand';
import type { BrandLogoProps } from './types';

export function BrandLogo({
  variant = 'dark',
  showWordmark = true,
  size = 'md',
  className = '',
}: BrandLogoProps) {
  const classes = [
    'ui-brand-logo',
    `ui-brand-logo--${variant}`,
    `ui-brand-logo--${size}`,
    className,
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <span className={classes}>
      <svg
        viewBox="0 0 32 32"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="ui-brand-logo__mark"
        aria-hidden="true"
      >
        <rect width="32" height="32" rx="8" fill="#2f1422" />
        <rect
          x="1.5"
          y="1.5"
          width="29"
          height="29"
          rx="6.5"
          stroke="#d4af37"
          strokeOpacity="0.6"
          strokeWidth="1"
        />
        {/* Royal wedding arch / lotus crest */}
        <path
          d="M16 5.5C19.8 8.3 22 12.1 22 16.5V24H10V16.5C10 12.1 12.2 8.3 16 5.5Z"
          stroke="#d4af37"
          strokeWidth="1.4"
          fill="#d4af37"
          fillOpacity="0.1"
        />
        {/* Intertwined rings */}
        <circle
          cx="14"
          cy="17.5"
          r="3.2"
          stroke="#d4af37"
          strokeWidth="1.4"
        />
        <circle
          cx="18"
          cy="17.5"
          r="3.2"
          stroke="#b48332"
          strokeWidth="1.4"
        />
        {/* Crown dot */}
        <circle cx="16" cy="9.8" r="1.2" fill="#d4af37" />
      </svg>

      {showWordmark && (
        <span className="ui-brand-logo__wordmark">{BRAND.name}</span>
      )}
    </span>
  );
}
