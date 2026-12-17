import { getDemoInvitationBundle } from '@/lib/invite/demoInvitations';
import { getAllTemplates } from '@/templates/registry';
import type { TemplateId } from '@/types/invitation';

export interface TemplateShowcaseItem {
  id: TemplateId;
  label: string;
  tagline: string;
  tierLabel: string;
  priceInr: number;
  coupleNames: string;
  location: string;
  heroImage: string;
  accentHex: string;
  backgroundHex: string;
  textHex: string;
  highlightBadge: string;
}

export const TEMPLATE_SHOWCASE_ITEMS: TemplateShowcaseItem[] =
  getAllTemplates().map(({ meta }) => {
    const bundle = getDemoInvitationBundle(meta.id);
    const { couple, venueGuide } = bundle.invitation.content_json;

    return {
      id: meta.id,
      label: meta.label,
      tagline: meta.tagline,
      tierLabel: meta.tierLabel,
      priceInr: meta.priceInr,
      coupleNames: `${couple.partner1Name} & ${couple.partner2Name}`,
      location: venueGuide.mainVenueName,
      heroImage: couple.heroPhotoUrl ?? '/demo/royal-hero.svg',
      accentHex: meta.accentHex,
      backgroundHex: meta.backgroundHex,
      textHex: meta.textHex,
      highlightBadge: meta.highlightBadge,
    };
  });

export interface HowItWorksStep {
  stepNumber: string;
  title: string;
  description: string;
}

export const HOW_IT_WORKS_STEPS: HowItWorksStep[] = [
  {
    stepNumber: '01',
    title: 'Pick a Launch Template',
    description:
      'Choose from Royal Heritage, Ivory Minimalist, or Temple Lotus—pre-loaded with balanced typography and ceremony structure.',
  },
  {
    stepNumber: '02',
    title: 'Customize & Preview Free',
    description:
      'Add couple stories, multi-event schedules with Google Maps, music, and up to 10 compressed WebP photos in our split-screen builder.',
  },
  {
    stepNumber: '03',
    title: 'Share & Track Real-Time RSVPs',
    description:
      'Publish to your custom /i/[slug], send personalized ?to= WhatsApp invites, and track confirmed headcounts and CSV exports live.',
  },
];

export interface PlannerBenefitItem {
  title: string;
  description: string;
}

export const PLANNER_BENEFITS: PlannerBenefitItem[] = [
  {
    title: 'Multi-Client Agency Workspace',
    description:
      'Manage dozens of couple weddings from one planner dashboard, cleanly separated from personal projects.',
  },
  {
    title: 'Shareable Client Approval Previews',
    description:
      'Send watermarked /preview/[id] links for couple & family sign-off before spending a single publish credit.',
  },
  {
    title: 'White-Label Studio Branding',
    description:
      'Replace platform footer branding with your own studio signature across every published client invitation.',
  },
  {
    title: 'Bulk 5-Pack Publish Credits',
    description:
      'Lock in ₹1,400 per invite with the ₹6,999 Planner 5-Pack and publish any approved draft in one click.',
  },
];

export interface ComparisonRow {
  feature: string;
  printed: string;
  videoPdf: string;
  manualWhatsapp: string;
  bestWeddingInvitation: string;
}

export const COMPARISON_ROWS: ComparisonRow[] = [
  {
    feature: 'Time to Launch',
    printed: '2–3 weeks',
    videoPdf: '3–7 days',
    manualWhatsapp: '5–10 days',
    bestWeddingInvitation: '5 minutes self-serve',
  },
  {
    feature: 'Working ?to= Guest Personalization',
    printed: 'Manual stickers',
    videoPdf: 'Generic file',
    manualWhatsapp: 'Per-guest fee',
    bestWeddingInvitation: 'Instant ?to= greeting + RSVP prefill',
  },
  {
    feature: 'Real-Time RSVP & Headcount Dashboard',
    printed: 'None',
    videoPdf: 'None',
    manualWhatsapp: 'Manual spreadsheet',
    bestWeddingInvitation: 'Live event-wise counts + CSV export',
  },
  {
    feature: 'Instant Venue / Timing Edits',
    printed: 'Reprint required',
    videoPdf: 'Re-render & resend',
    manualWhatsapp: 'Agency turnaround',
    bestWeddingInvitation: 'Live in seconds, same URL',
  },
  {
    feature: 'Google Maps & Add to Calendar (.ics)',
    printed: 'No',
    videoPdf: 'Static text',
    manualWhatsapp: 'Limited',
    bestWeddingInvitation: 'Built-in per event',
  },
  {
    feature: 'White-Label Planner Credits',
    printed: 'N/A',
    videoPdf: 'Watermarked',
    manualWhatsapp: 'High retainer',
    bestWeddingInvitation: '₹1,400/invite in 5-Pack',
  },
];

export interface PricingPlanCard {
  id: string;
  audience: 'couples' | 'planners';
  name: string;
  priceInr: string;
  cadence: string;
  badge?: string;
  highlighted?: boolean;
  features: string[];
  ctaLabel: string;
  ctaHref: string;
}

export const PRICING_PLANS: PricingPlanCard[] = [
  ...getAllTemplates().map(({ meta }) => ({
    id: meta.id,
    audience: 'couples' as const,
    name: `${meta.label} (${meta.tierLabel})`,
    priceInr: `₹${meta.priceInr.toLocaleString('en-IN')}`,
    cadence: 'one-time per wedding',
    badge: meta.highlightBadge,
    highlighted: meta.id === 'royal-heritage',
    features: [
      meta.tagline,
      'Custom /i/[slug] URL & watermark removed',
      '10-photo WebP gallery, music, story film & live RSVPs',
      'Working ?to= guest personalization & WhatsApp share',
    ],
    ctaLabel: `Use ${meta.label}`,
    ctaHref: `/demo/${meta.id}`,
  })),
  {
    id: 'planner_pack_5',
    audience: 'planners',
    name: 'Planner 5-Pack',
    priceInr: '₹6,999',
    cadence: '5 publish credits (₹1,400/invite)',
    badge: 'For Agencies',
    features: [
      'Dedicated multi-client Agency Workspace',
      'Valid across any template tier (₹1,999–₹3,999 value)',
      'White-label custom studio footer on every invite',
      'Unlimited watermarked client approval previews',
    ],
    ctaLabel: 'Create Planner Workspace',
    ctaHref: '/dashboard',
  },
];

export interface FaqItem {
  question: string;
  answer: string;
}

export const LANDING_FAQS: FaqItem[] = [
  {
    question: 'Can I build and preview my entire invitation before paying?',
    answer:
      'Yes. Sign in, pick any template, customize your couple details, events, and photos, and share your watermarked /preview link for free. You only pay when you are ready to publish on your custom /i/[slug] URL.',
  },
  {
    question: 'How does ?to= guest personalization work on WhatsApp?',
    answer:
      'Use our Guest Link Generator to create links like /i/aarav-meera?to=Rahul%20Sharma. When Rahul opens the link, the splash screen and hero greet him by name and pre-fill his RSVP form automatically.',
  },
  {
    question: 'Will background music auto-play reliably inside WhatsApp Browser?',
    answer:
      'Mobile and in-app browsers block raw autoplay on load. Our theatrical "Open Invitation" cover reveal starts music directly on your guest’s tap, with a non-overlapping Sound On/Off toggle.',
  },
  {
    question: 'Can I edit event timings or venues after publishing?',
    answer:
      'Yes. Any updates you save in the split-screen builder go live immediately at the exact same /i/[slug] URL—no re-sending PDFs or links.',
  },
  {
    question: 'How do Wedding Planner 5-Pack credits work?',
    answer:
      'Create an Agency Workspace in your dashboard, purchase the ₹6,999 5-Pack, and redeem 1 credit per client invitation whenever a couple approves their draft preview.',
  },
];

export function buildDemoPersonalizedUrl(
  templateId: TemplateId,
  guestName: string
): string {
  const trimmed = guestName.trim();
  if (!trimmed) {
    return `/demo/${templateId}`;
  }
  return `/demo/${templateId}?to=${encodeURIComponent(trimmed)}`;
}
