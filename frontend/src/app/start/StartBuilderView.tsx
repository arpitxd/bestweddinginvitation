'use client';

import { useEffect, useRef, useState } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { BuilderView } from '@/app/builder/[id]/BuilderView';
import { BuilderLoadingSkeleton } from '@/components/molecules/BuilderLoadingSkeleton';
import { isSupabaseConfigured } from '@/lib/env';
import { createBrowserSupabaseClient } from '@/lib/supabase/client';
import { ensurePersonalWorkspace } from '@/lib/workspace/ensurePersonalWorkspace';
import {
  createDraftInvitation,
  fetchUserWorkspaces,
} from '@/lib/workspace/workspaceService';
import { getTemplateEntry, isRegisteredTemplate } from '@/templates/registry';
import type {
  InvitationRecord,
  WeddingEventRecord,
  Workspace,
} from '@/types/invitation';

interface ReadyBuilderBundle {
  invitation: InvitationRecord;
  workspace: Workspace;
  events: WeddingEventRecord[];
  userEmail: string | null;
}

export function StartBuilderView() {
  const router = useRouter();
  const searchParams = useSearchParams();
  // Freeze launch params on first render. After the draft is created we call
  // history.replaceState('/builder/<id>'), which Next.js syncs into
  // useSearchParams (dropping `template`). Reading live params would re-run
  // the bootstrap with an empty template and bounce the user to /templates.
  const [launchParams] = useState(() => ({
    template: searchParams.get('template')?.trim() ?? '',
    workspaceId: searchParams.get('workspaceId')?.trim() || null,
  }));
  const rawTemplate = launchParams.template;
  const requestedWorkspaceId = launchParams.workspaceId;

  const isValidTemplate =
    Boolean(rawTemplate) && isRegisteredTemplate(rawTemplate);
  const templateLabel = isValidTemplate
    ? getTemplateEntry(rawTemplate).meta.label
    : null;

  const [readyBundle, setReadyBundle] = useState<ReadyBuilderBundle | null>(
    null
  );
  const hasStartedRef = useRef(false);

  useEffect(() => {
    if (hasStartedRef.current) {
      return;
    }
    hasStartedRef.current = true;

    if (!rawTemplate || !isRegisteredTemplate(rawTemplate)) {
      router.replace('/templates');
      return;
    }

    if (!isSupabaseConfigured()) {
      router.replace('/login');
      return;
    }

    const startParams = new URLSearchParams({ template: rawTemplate });
    if (requestedWorkspaceId) {
      startParams.set('workspaceId', requestedWorkspaceId);
    }
    const startPath = `/start?${startParams.toString()}`;

    const bootstrapDraft = async () => {
      try {
        const supabase = createBrowserSupabaseClient();
        const {
          data: { session },
        } = await supabase.auth.getSession();

        let activeUser = session?.user ?? null;
        if (!activeUser) {
          const {
            data: { user },
          } = await supabase.auth.getUser();
          activeUser = user ?? null;
        }

        if (!activeUser) {
          router.replace(`/login?next=${encodeURIComponent(startPath)}`);
          return;
        }

        let workspaces = await fetchUserWorkspaces(supabase, activeUser.id);
        if (workspaces.length === 0) {
          const { workspace: createdPersonal } = await ensurePersonalWorkspace(
            supabase,
            activeUser
          );
          workspaces = [createdPersonal];
        }

        const matchedWorkspace = requestedWorkspaceId
          ? workspaces.find((ws) => ws.id === requestedWorkspaceId)
          : undefined;
        const targetWorkspace = matchedWorkspace ?? workspaces[0];

        const { invitation, events } = await createDraftInvitation(supabase, {
          workspaceId: targetWorkspace.id,
          templateId: rawTemplate,
          isWhitelabel: targetWorkspace.type === 'agency',
        });

        if (typeof window !== 'undefined') {
          window.history.replaceState(null, '', `/builder/${invitation.id}`);
        }

        setReadyBundle({
          invitation,
          workspace: targetWorkspace,
          events,
          userEmail: activeUser.email ?? null,
        });
      } catch {
        router.replace('/templates');
      }
    };

    void bootstrapDraft();
  }, [rawTemplate, requestedWorkspaceId, router]);

  if (readyBundle) {
    return (
      <BuilderView
        initialInvitation={readyBundle.invitation}
        workspace={readyBundle.workspace}
        initialEvents={readyBundle.events}
        userEmail={readyBundle.userEmail}
      />
    );
  }

  return <BuilderLoadingSkeleton templateLabel={templateLabel} />;
}
