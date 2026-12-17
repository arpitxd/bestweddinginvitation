'use client';

import type { ReactNode } from 'react';
import { AnimatePresence } from 'framer-motion';
import { Eye, Volume2, VolumeX } from 'lucide-react';
import { InviteSplash } from '@/components/molecules/InviteSplash';
import type { TemplateComponentProps } from './types';

interface TemplateShellChromeProps {
  templateClassName: string;
  props: TemplateComponentProps;
  customSplash?: ReactNode;
  children: ReactNode;
}

/**
 * Shared splash-reveal and non-overlapping floating sound/preview controls
 * usable by template layouts without duplicating overlay logic.
 */
export function TemplateShellChrome({
  templateClassName,
  props,
  customSplash,
  children,
}: TemplateShellChromeProps) {
  const {
    invitation,
    guestName,
    mode,
    isOpen,
    embeddedPreview,
    formattedDate,
    onOpen,
    audio,
  } = props;
  const { couple } = invitation.content_json;

  return (
    <div
      className={`invite-shell ${templateClassName}`}
      data-theme={invitation.template_id}
      data-template={invitation.template_id}
    >
      <AnimatePresence>
        {!isOpen &&
          (customSplash ?? (
            <InviteSplash
              partner1Name={couple.partner2Name}
              partner2Name={couple.partner1Name}
              formattedDate={formattedDate}
              guestName={guestName}
              hasMusic={audio.isAvailable}
              onOpen={onOpen}
            />
          ))}
      </AnimatePresence>

      <main className="invite-shell__main">{children}</main>

      {!embeddedPreview && isOpen && mode === 'preview' && (
        <div className="invite-shell__preview-pill" role="status">
          <Eye className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Preview Mode</span>
        </div>
      )}

      {!embeddedPreview && isOpen && audio.isAvailable && (
        <button
          type="button"
          onClick={audio.togglePlayback}
          aria-pressed={audio.isPlaying}
          className="invite-shell__sound-pill"
        >
          {audio.isPlaying ? (
            <Volume2 className="h-4 w-4" aria-hidden="true" />
          ) : (
            <VolumeX className="h-4 w-4" aria-hidden="true" />
          )}
          <span>{audio.isPlaying ? 'Sound On' : 'Sound Off'}</span>
        </button>
      )}
    </div>
  );
}
