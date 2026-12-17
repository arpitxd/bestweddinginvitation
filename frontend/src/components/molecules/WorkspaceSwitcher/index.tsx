'use client';

import { Briefcase, Plus, User } from 'lucide-react';
import { Button } from '@/components/atoms/Button';
import type { WorkspaceSwitcherProps } from './types';

export function WorkspaceSwitcher({
  workspaces,
  activeWorkspaceId,
  onSelectWorkspace,
  onOpenCreateAgency,
}: WorkspaceSwitcherProps) {
  return (
    <div className="ui-ws-switcher" role="region" aria-label="Workspaces">
      <div className="ui-ws-switcher__list">
        {workspaces.map((ws) => {
          const isActive = ws.id === activeWorkspaceId;
          return (
            <button
              key={ws.id}
              type="button"
              aria-pressed={isActive}
              onClick={() => onSelectWorkspace(ws.id)}
              className={`ui-ws-switcher__pill ${
                isActive ? 'ui-ws-switcher__pill--active' : ''
              }`}
            >
              {ws.type === 'agency' ? (
                <Briefcase className="h-3.5 w-3.5" aria-hidden="true" />
              ) : (
                <User className="h-3.5 w-3.5" aria-hidden="true" />
              )}
              <span>{ws.name}</span>
            </button>
          );
        })}
      </div>

      <Button
        variant="outline"
        size="sm"
        leftIcon={<Plus className="h-4 w-4" />}
        onClick={onOpenCreateAgency}
      >
        Create Planner Workspace
      </Button>
    </div>
  );
}
