import { Suspense } from 'react';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { InviteRenderer } from '@/components/organisms/InviteRenderer';
import { BRAND } from '@/lib/brand';
import { getSiteUrl } from '@/lib/env';
import {
  getPublishedInvitationBySlug,
  resolveGuestNameFromToken,
} from '@/lib/invite/fetchInvitation';
import { formatWeddingDate, sanitizeGuestName } from '@/lib/invite/formatters';

function readSingleParam(
  value: string | string[] | undefined
): string | undefined {
  return Array.isArray(value) ? value[0] : value;
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const bundle = await getPublishedInvitationBySlug(slug);

  if (!bundle) {
    return {
      title: `Wedding Invitation | ${BRAND.name}`,
    };
  }

  const { couple, primaryDateIso, venueGuide } = bundle.invitation.content_json;
  const coupleTitle = `${couple.partner2Name} & ${couple.partner1Name}`;
  const formattedDate = formatWeddingDate(primaryDateIso);
  const title = `${coupleTitle} — Wedding Invitation`;
  const description = `Join ${coupleTitle} on ${formattedDate} at ${venueGuide.mainVenueName}. Tap to view schedule & RSVP.`;
  const heroImage = couple.heroPhotoUrl;

  return {
    title,
    description,
    openGraph: {
      title,
      description,
      type: 'website',
      url: `${getSiteUrl()}/i/${slug}`,
      images: heroImage
        ? [
            {
              url: heroImage,
              width: 1200,
              height: 800,
              alt: coupleTitle,
            },
          ]
        : undefined,
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: heroImage ? [heroImage] : undefined,
    },
  };
}

async function PublishedInviteContent({
  params,
  searchParams,
}: {
  params: Promise<{ slug: string }>;
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}) {
  const [{ slug }, query] = await Promise.all([params, searchParams]);
  const bundle = await getPublishedInvitationBySlug(slug);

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
      mode="live"
      shareUrl={`${getSiteUrl()}/i/${slug}`}
    />
  );
}

export default function PublishedInvitationPage({
  params,
  searchParams,
}: {
  params: Promise<{ slug: string }>;
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}) {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-screen items-center justify-center bg-[#1b0914] text-sm text-[#f8efe2]">
          Opening wedding invitation...
        </div>
      }
    >
      <PublishedInviteContent params={params} searchParams={searchParams} />
    </Suspense>
  );
}
