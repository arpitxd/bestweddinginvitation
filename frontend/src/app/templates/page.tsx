import { Suspense } from 'react';
import type { Metadata } from 'next';
import { io } from 'next/cache';
import { BRAND } from '@/lib/brand';
import { isSupabaseConfigured } from '@/lib/env';
import { createServerSupabaseClient } from '@/lib/supabase/server';
import { parseFilterSearchParams } from '@/lib/templates/catalogFilter';
import { ensurePersonalWorkspace } from '@/lib/workspace/ensurePersonalWorkspace';
import { fetchUserWorkspaces } from '@/lib/workspace/workspaceService';
import type { Workspace } from '@/types/invitation';
import { TemplatesCatalogView } from './TemplatesCatalogView';

export const metadata: Metadata = {
  title: `Wedding Invitation Templates | ${BRAND.name}`,
  description:
    'Browse luxury digital wedding website templates by style, theme tone, color palette, price, and features. Preview live demos or customize in minutes.',
};

function readSingleParam(
  value: string | string[] | undefined
): string | undefined {
  return Array.isArray(value) ? value[0] : value;
}

async function TemplatesCatalogContent({
  searchParams,
}: {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}) {
  await io();
  const rawParams = await searchParams;
  const initialFilterState = parseFilterSearchParams(rawParams);
  const requestedWorkspaceId = readSingleParam(rawParams.workspaceId) ?? null;
  const selectedTemplateId = readSingleParam(rawParams.select) ?? null;

  let isAuthenticated = false;
  let workspaces: Workspace[] = [];
  let initialWorkspaceId: string | null = null;

  if (isSupabaseConfigured()) {
    try {
      const supabase = await createServerSupabaseClient();
      const {
        data: { user },
      } = await supabase.auth.getUser();

      if (user) {
        isAuthenticated = true;
        const { workspace: personal } = await ensurePersonalWorkspace(
          supabase,
          user
        );
        const all = await fetchUserWorkspaces(supabase, user.id);
        workspaces = all.length > 0 ? all : [personal];

        const matched = requestedWorkspaceId
          ? workspaces.find((ws) => ws.id === requestedWorkspaceId)
          : undefined;
        initialWorkspaceId = matched?.id ?? workspaces[0]?.id ?? null;
      }
    } catch {
      // Allow public catalog browsing even if auth lookup fails
    }
  }

  return (
    <TemplatesCatalogView
      isAuthenticated={isAuthenticated}
      workspaces={workspaces}
      initialWorkspaceId={initialWorkspaceId}
      initialFilterState={initialFilterState}
      initialSelectedTemplateId={selectedTemplateId}
    />
  );
}

export default function TemplatesPage({
  searchParams,
}: {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}) {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-screen items-center justify-center bg-[#faf6f0] text-sm text-[#6b5a62]">
          Loading template catalog...
        </div>
      }
    >
      <TemplatesCatalogContent searchParams={searchParams} />
    </Suspense>
  );
}
