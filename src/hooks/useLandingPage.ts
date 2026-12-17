import { useCallback, useMemo, useState } from 'react';
import { buildDemoPersonalizedUrl } from '@/lib/marketing/landingData';
import type { TemplateId } from '@/types/invitation';

export type PricingAudienceFilter = 'all' | 'couples' | 'planners';

export function useLandingPage() {
  const [guestPreviewName, setGuestPreviewName] = useState('Rahul Sharma');
  const [activeDemoTemplate, setActiveDemoTemplate] =
    useState<TemplateId>('royal-heritage');
  const [pricingAudience, setPricingAudience] =
    useState<PricingAudienceFilter>('all');
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const activeDemoHref = useMemo(
    () => buildDemoPersonalizedUrl(activeDemoTemplate, guestPreviewName),
    [activeDemoTemplate, guestPreviewName]
  );

  const toggleFaq = useCallback((index: number) => {
    setOpenFaqIndex((prev) => (prev === index ? null : index));
  }, []);

  const toggleMobileMenu = useCallback(() => {
    setMobileMenuOpen((prev) => !prev);
  }, []);

  const closeMobileMenu = useCallback(() => {
    setMobileMenuOpen(false);
  }, []);

  return {
    guestPreviewName,
    activeDemoTemplate,
    pricingAudience,
    openFaqIndex,
    mobileMenuOpen,
    activeDemoHref,
    setGuestPreviewName,
    setActiveDemoTemplate,
    setPricingAudience,
    toggleFaq,
    toggleMobileMenu,
    closeMobileMenu,
  };
}
