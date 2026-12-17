'use client';

import { CalendarPlus, Check, Copy, Share2 } from 'lucide-react';
import type { ShareFooterSectionProps } from './types';

export function ShareFooterSection({
  whatsAppHref,
  copiedLink,
  footerText,
  onCopyLink,
  onDownloadIcs,
}: ShareFooterSectionProps) {
  return (
    <footer className="inv-footer pb-24" aria-label="Share and footer">
      <div className="inv-footer__actions">
        <a
          href={whatsAppHref}
          target="_blank"
          rel="noopener noreferrer"
          className="inv-footer__btn"
        >
          <Share2 className="h-4 w-4" aria-hidden="true" />
          <span>Share on WhatsApp</span>
        </a>

        <button
          type="button"
          onClick={onDownloadIcs}
          className="inv-footer__btn"
        >
          <CalendarPlus className="h-4 w-4" aria-hidden="true" />
          <span>Add to Calendar (.ics)</span>
        </button>

        <button
          type="button"
          onClick={onCopyLink}
          className="inv-footer__btn"
        >
          {copiedLink ? (
            <Check className="h-4 w-4" aria-hidden="true" />
          ) : (
            <Copy className="h-4 w-4" aria-hidden="true" />
          )}
          <span>{copiedLink ? 'Link Copied' : 'Copy Link'}</span>
        </button>
      </div>

      <p className="inv-footer__brand">{footerText}</p>
    </footer>
  );
}
