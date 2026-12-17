export interface TemplatePricingMeta {
  id: string;
  label: string;
  tierLabel: string;
  priceInr: number;
  creditsRequired: number;
}

export const DEFAULT_TEMPLATE_ID = 'royal-heritage';

export const TEMPLATE_PRICING_CATALOG: Record<string, TemplatePricingMeta> = {
  'royal-heritage': {
    id: 'royal-heritage',
    label: 'Royal Heritage',
    tierLabel: 'Premium',
    priceInr: 2999,
    creditsRequired: 1,
  },
  'ivory-minimalist': {
    id: 'ivory-minimalist',
    label: 'Ivory Minimalist',
    tierLabel: 'Signature',
    priceInr: 1999,
    creditsRequired: 1,
  },
  'temple-lotus': {
    id: 'temple-lotus',
    label: 'Temple Lotus',
    tierLabel: 'Royal',
    priceInr: 3999,
    creditsRequired: 1,
  },
  'sunset-vows': {
    id: 'sunset-vows',
    label: 'Sunset Vows',
    tierLabel: 'Royal',
    priceInr: 3499,
    creditsRequired: 1,
  },
  'coastal-breeze': {
    id: 'coastal-breeze',
    label: 'Coastal Breeze',
    tierLabel: 'Premium',
    priceInr: 2499,
    creditsRequired: 1,
  },
  'nikah-emerald': {
    id: 'nikah-emerald',
    label: 'Nikah Emerald',
    tierLabel: 'Premium',
    priceInr: 2999,
    creditsRequired: 1,
  },
};

export function getTemplatePricingMeta(templateId: string): TemplatePricingMeta {
  return (
    TEMPLATE_PRICING_CATALOG[templateId] ??
    TEMPLATE_PRICING_CATALOG[DEFAULT_TEMPLATE_ID]
  );
}
