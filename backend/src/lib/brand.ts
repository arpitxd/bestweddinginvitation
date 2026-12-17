export const BRAND = {
  name: 'BestWeddingInvitation',
  shortName: 'BestWeddingInvitation',
  tagline: 'Interactive Digital Wedding Websites & Real-Time RSVP',
  shortDescription:
    'BestWeddingInvitation — Interactive Digital Wedding Invitations',
  domain: 'bestweddinginvitation.com',
  footerCredit: 'Crafted with BestWeddingInvitation',
  icsProdId: '-//BestWeddingInvitation//Digital Invite//EN',
  receiptPrefix: 'bwi',
} as const;

export function getBrandOrigin(): string {
  const configured = process.env.NEXT_PUBLIC_SITE_URL;
  if (configured) {
    return configured.replace(/\/+$/, '');
  }
  return `https://${BRAND.domain}`;
}
