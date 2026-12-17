import { Suspense } from 'react';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { InviteRenderer } from '@/components/organisms/InviteRenderer';
import { BRAND } from '@/lib/brand';
import { getSiteUrl } from '@/lib/env';
import { getDemoInvitationBundle } from '@/lib/invite/demoInvitations';
import { formatWeddingDate, sanitizeGuestName } from '@/lib/invite/formatters';
import { getInviteThemePreset, isValidTemplateId } from '@/lib/invite/themes';

function readSingleParam(
  value: string | string[] | undefined
): string | undefined {
  return Array.isArray(value) ? value[0] : value;
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ template: string }>;
}): Promise<Metadata> {
  const { template } = await params;

  if (!isValidTemplateId(template)) {
    return { title: `Demo Not Found | ${BRAND.name}` };
  }

  const preset = getInviteThemePreset(template);
  const bundle = getDemoInvitationBundle(template);
  const { couple, primaryDateIso } = bundle.invitation.content_json;
  const coupleTitle = `${couple.partner1Name} & ${couple.partner2Name}`;

  return {
    title: `${coupleTitle} (${preset.label} Demo) | ${BRAND.name}`,
    description: `${preset.tagline} — Live interactive demo for ${coupleTitle} (${formatWeddingDate(primaryDateIso)}).`,
    openGraph: {
      title: `${coupleTitle} — ${preset.label} Demo`,
      description: preset.tagline,
      images: couple.heroPhotoUrl ? [couple.heroPhotoUrl] : undefined,
    },
  };
}

async function DemoInviteContent({
  params,
  searchParams,
}: {
  params: Promise<{ template: string }>;
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}) {
  const [{ template }, query] = await Promise.all([params, searchParams]);

  if (!isValidTemplateId(template)) {
    notFound();
  }

  const bundle = getDemoInvitationBundle(template);
  const guestName = sanitizeGuestName(readSingleParam(query.to));

  return (
    <InviteRenderer
      invitation={bundle.invitation}
      events={bundle.events}
      guestName={guestName}
      mode="demo"
      shareUrl={`${getSiteUrl()}/demo/${template}`}
    />
  );
}

export default function DemoInvitationPage({
  params,
  searchParams,
}: {
  params: Promise<{ template: string }>;
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}) {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-screen items-center justify-center bg-[#1b0914] text-sm text-[#f8efe2]">
          Loading interactive demo...
        </div>
      }
    >
      <DemoInviteContent params={params} searchParams={searchParams} />
    </Suspense>
  );
}
