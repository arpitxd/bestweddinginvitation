import { Suspense } from 'react';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { InviteRenderer } from '@/components/organisms/InviteRenderer';
import { BRAND } from '@/lib/brand';
import { getSiteUrl } from '@/lib/env';
import {
  getInvitationForPreviewById,
  resolveGuestNameFromToken,
} from '@/lib/invite/fetchInvitation';
import { sanitizeGuestName } from '@/lib/invite/formatters';

export const metadata: Metadata = {
  title: `Invitation Preview | ${BRAND.name}`,
  robots: {
    index: false,
    follow: false,
  },
};

function readSingleParam(
  value: string | string[] | undefined
): string | undefined {
  return Array.isArray(value) ? value[0] : value;
}

async function PreviewInviteContent({
  params,
  searchParams,
}: {
  params: Promise<{ id: string }>;
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}) {
  const [{ id }, query] = await Promise.all([params, searchParams]);
  const bundle = await getInvitationForPreviewById(id);

  if (!bundle) {
    notFound();
  }

  const toParam = sanitizeGuestName(readSingleParam(query.to));
  const guestToken = readSingleParam(query.g);
  const tokenGuestName = toParam
    ? null
    : await resolveGuestNameFromToken(bundle.invitation.id, guestToken);

  return (
    <InviteRenderer
      invitation={bundle.invitation}
      events={bundle.events}
      guestName={toParam ?? tokenGuestName}
      mode="preview"
      shareUrl={`${getSiteUrl()}/preview/${id}`}
    />
  );
}

export default function PreviewInvitationPage({
  params,
  searchParams,
}: {
  params: Promise<{ id: string }>;
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}) {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-screen items-center justify-center bg-[#1b0914] text-sm text-[#f8efe2]">
          Loading preview...
        </div>
      }
    >
      <PreviewInviteContent params={params} searchParams={searchParams} />
    </Suspense>
  );
}
