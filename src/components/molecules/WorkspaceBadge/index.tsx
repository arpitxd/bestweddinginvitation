'use client';

import { Briefcase, User } from 'lucide-react';
import type { WorkspaceBadgeProps } from './types';

export function WorkspaceBadge({ workspace }: WorkspaceBadgeProps) {
  const isAgency = workspace.type === 'agency';

  return (
    <div className="ui-workspace-badge">
      <div className="ui-workspace-badge__meta">
        <span className="ui-workspace-badge__icon" aria-hidden="true">
          {isAgency ? (
            <Briefcase className="h-4 w-4" />
          ) : (
            <User className="h-4 w-4" />
          )}
        </span>
        <div>
          <p className="ui-workspace-badge__name">{workspace.name}</p>
          <p className="ui-workspace-badge__type">
            {isAgency ? 'Agency workspace' : 'Personal workspace'}
          </p>
        </div>
      </div>

      <span className="ui-workspace-badge__credits">
        {workspace.credits_balance} credits
      </span>
    </div>
  );
}
