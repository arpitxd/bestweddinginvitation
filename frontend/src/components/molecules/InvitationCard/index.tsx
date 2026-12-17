'use client';

import Link from 'next/link';
import { Check, Copy, Edit3, Eye, Users } from 'lucide-react';
import { getInviteThemePreset } from '@/lib/invite/themes';
import type { InvitationCardProps } from './types';

export function InvitationCard({
  invitation,
  isCopied,
  onCopyLink,
}: InvitationCardProps) {
  const { couple } = invitation.content_json;
  const preset = getInviteThemePreset(invitation.template_id);
  const coupleTitle =
    couple.partner1Name && couple.partner2Name
      ? `${couple.partner1Name} & ${couple.partner2Name}`
      : 'Untitled Invitation';

  return (
    <article className="ui-invite-card">
      <div className="ui-invite-card__top">
        <div>
          <h3 className="ui-invite-card__couple">{coupleTitle}</h3>
          <p className="ui-invite-card__slug">
            /{invitation.status === 'published' ? `i/${invitation.slug}` : `preview/${invitation.id}`}
          </p>
        </div>

        <div className="ui-invite-card__badges">
          <span
            className={`ui-invite-card__badge ui-invite-card__badge--${invitation.status}`}
          >
            {invitation.status}
          </span>
          <span className="ui-invite-card__badge ui-invite-card__badge--template">
            {preset.label}
          </span>
        </div>
      </div>

      <div className="ui-invite-card__actions">
        <Link
          href={`/builder/${invitation.id}`}
          className="ui-invite-card__link-btn ui-invite-card__link-btn--primary"
        >
          <Edit3 className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Edit in Builder</span>
        </Link>

        <Link
          href={`/preview/${invitation.id}`}
          target="_blank"
          rel="noopener noreferrer"
          className="ui-invite-card__link-btn"
        >
          <Eye className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Preview</span>
        </Link>

        <Link
          href={`/dashboard/${invitation.id}/rsvps`}
          className="ui-invite-card__link-btn"
        >
          <Users className="h-3.5 w-3.5" aria-hidden="true" />
          <span>View RSVPs</span>
        </Link>

        <button
          type="button"
          onClick={() => onCopyLink(invitation)}
          className="ui-invite-card__link-btn"
        >
          {isCopied ? (
            <Check className="h-3.5 w-3.5" aria-hidden="true" />
          ) : (
            <Copy className="h-3.5 w-3.5" aria-hidden="true" />
          )}
          <span>{isCopied ? 'Copied' : 'Copy Link'}</span>
        </button>
      </div>
    </article>
  );
}
