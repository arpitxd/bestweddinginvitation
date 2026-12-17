'use client';

import { Sparkles } from 'lucide-react';
import type { BrandHeaderProps } from './types';

export function BrandHeader({ title, subtitle, badgeText }: BrandHeaderProps) {
  return (
    <header className="ui-brand-header">
      {badgeText && (
        <span className="ui-brand-header__badge">
          <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
          <span>{badgeText}</span>
        </span>
      )}
      <h1 className="ui-brand-header__title">{title}</h1>
      <p className="ui-brand-header__subtitle">{subtitle}</p>
    </header>
  );
}
