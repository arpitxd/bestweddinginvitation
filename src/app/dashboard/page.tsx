import { Suspense } from 'react';
import { redirect } from 'next/navigation';
import { isSupabaseConfigured } from '@/lib/env';
import { createServerSupabaseClient } from '@/lib/supabase/server';
import { ensurePersonalWorkspace } from '@/lib/workspace/ensurePersonalWorkspace';
import {
  fetchUserWorkspaces,
  fetchWorkspaceInvitations,
} from '@/lib/workspace/workspaceService';
import type { AuthSessionUser } from '@/types/auth';
import { DashboardView } from './DashboardView';

async function DashboardContent() {
  if (!isSupabaseConfigured()) {
    redirect('/login');
  }

  const supabase = await createServerSupabaseClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    redirect('/login');
  }

  const { workspace: personalWorkspace } = await ensurePersonalWorkspace(
    supabase,
    user
  );
  const allWorkspaces = await fetchUserWorkspaces(supabase, user.id);
  const workspaces =
    allWorkspaces.length > 0 ? allWorkspaces : [personalWorkspace];
  const activeWorkspace = workspaces[0];
  const initialInvitations = await fetchWorkspaceInvitations(
    supabase,
    activeWorkspace.id
  );

  const sessionUser: AuthSessionUser = {
    id: user.id,
    email: user.email ?? null,
    fullName:
      typeof user.user_metadata?.full_name === 'string'
        ? user.user_metadata.full_name
        : typeof user.user_metadata?.name === 'string'
          ? user.user_metadata.name
          : null,
    avatarUrl:
      typeof user.user_metadata?.avatar_url === 'string'
        ? user.user_metadata.avatar_url
        : null,
  };

  return (
    <DashboardView
      user={sessionUser}
      initialWorkspaces={workspaces}
      initialActiveWorkspaceId={activeWorkspace.id}
      initialInvitations={initialInvitations}
    />
  );
}

export default function DashboardPage() {
  return (
    <main className="min-h-screen px-4 py-10 sm:px-6">
      <Suspense
        fallback={
          <div className="mx-auto max-w-5xl rounded-2xl border border-[#eadfd1] bg-white p-8 text-center text-sm text-[#6b5a62]">
            Loading your workspace...
          </div>
        }
      >
        <DashboardContent />
      </Suspense>
    </main>
  );
}
