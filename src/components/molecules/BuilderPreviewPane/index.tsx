'use client';

import { Monitor, Smartphone } from 'lucide-react';
import { InviteRenderer } from '@/components/organisms/InviteRenderer';
import type { BuilderPreviewPaneProps } from './types';

export function BuilderPreviewPane({
  invitation,
  events,
  previewDevice,
  onChangeDevice,
}: BuilderPreviewPaneProps) {
  return (
    <aside className="ui-builder-preview" aria-label="Live invitation preview">
      <div className="ui-builder-preview__toolbar">
        <span className="ui-builder-preview__title">Live Preview</span>

        <div
          className="ui-builder-preview__toggles"
          role="group"
          aria-label="Preview viewport toggle"
        >
          <button
            type="button"
            aria-pressed={previewDevice === 'mobile'}
            onClick={() => onChangeDevice('mobile')}
            className={`ui-builder-preview__device-btn ${
              previewDevice === 'mobile'
                ? 'ui-builder-preview__device-btn--active'
                : ''
            }`}
          >
            <Smartphone className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Mobile (375px)</span>
          </button>

          <button
            type="button"
            aria-pressed={previewDevice === 'desktop'}
            onClick={() => onChangeDevice('desktop')}
            className={`ui-builder-preview__device-btn ${
              previewDevice === 'desktop'
                ? 'ui-builder-preview__device-btn--active'
                : ''
            }`}
          >
            <Monitor className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Desktop</span>
          </button>
        </div>
      </div>

      <div className="ui-builder-preview__viewport-wrap">
        <div
          data-testid="builder-preview-frame"
          className={`ui-builder-preview__frame ui-builder-preview__frame--${previewDevice}`}
        >
          <InviteRenderer
            invitation={invitation}
            events={events}
            mode="preview"
            embeddedPreview
          />
        </div>
      </div>
    </aside>
  );
}
