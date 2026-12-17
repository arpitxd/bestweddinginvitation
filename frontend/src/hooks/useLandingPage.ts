import { useCallback, useEffect, useMemo, useState } from 'react';
import type { User } from '@supabase/supabase-js';
import { signOutUser } from '@/lib/auth/authService';
import { isSupabaseConfigured } from '@/lib/env';
import { buildDemoPersonalizedUrl } from '@/lib/marketing/landingData';
import { createBrowserSupabaseClient } from '@/lib/supabase/client';
import type { TemplateId } from '@/types/invitation';

export type PricingAudienceFilter = 'all' | 'couples' | 'planners';

export interface UseLandingPageOptions {
  initialIsAuthenticated?: boolean;
  initialUserDisplayName?: string | null;
  onSignedOut?: () => void;
}

function resolveUserDisplayName(user: User | null | undefined): string | null {
  if (!user) return null;
  const fullName =
    typeof user.user_metadata?.full_name === 'string'
      ? user.user_metadata.full_name.trim()
      : typeof user.user_metadata?.name === 'string'
        ? user.user_metadata.name.trim()
        : '';
  return fullName || user.email || null;
}

export function useLandingPage(options: UseLandingPageOptions = {}) {
  const {
    initialIsAuthenticated = false,
    initialUserDisplayName = null,
    onSignedOut,
  } = options;

  const [guestPreviewName, setGuestPreviewName] = useState('Rahul Sharma');
  const [activeDemoTemplate, setActiveDemoTemplate] =
    useState<TemplateId>('royal-heritage');
  const [pricingAudience, setPricingAudience] =
    useState<PricingAudienceFilter>('all');
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const [clientAuthOverride, setClientAuthOverride] = useState<{
    isAuthenticated: boolean;
    userDisplayName: string | null;
  } | null>(null);
  const [isSigningOut, setIsSigningOut] = useState(false);

  const isAuthenticated =
    clientAuthOverride?.isAuthenticated ?? initialIsAuthenticated;
  const userDisplayName =
    clientAuthOverride !== null
      ? clientAuthOverride.userDisplayName
      : initialUserDisplayName;

  useEffect(() => {
    if (!isSupabaseConfigured()) {
      return;
    }

    let isActive = true;
    const supabase = createBrowserSupabaseClient();

    void supabase.auth.getSession().then(({ data: { session } }) => {
      if (!isActive) return;
      if (session?.user) {
        setClientAuthOverride({
          isAuthenticated: true,
          userDisplayName: resolveUserDisplayName(session.user),
        });
      }
    });

    void supabase.auth.getUser().then(({ data: { user }, error }) => {
      if (!isActive) return;
      if (error || !user) {
        setClientAuthOverride({
          isAuthenticated: false,
          userDisplayName: null,
        });
      } else {
        setClientAuthOverride({
          isAuthenticated: true,
          userDisplayName: resolveUserDisplayName(user),
        });
      }
    });

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      if (!isActive) return;
      setClientAuthOverride({
        isAuthenticated: Boolean(session?.user),
        userDisplayName: resolveUserDisplayName(session?.user),
      });
    });

    return () => {
      isActive = false;
      subscription.unsubscribe();
    };
  }, []);

  const handleSignOut = useCallback(async () => {
    if (!isSupabaseConfigured()) return;
    setIsSigningOut(true);
    try {
      const supabase = createBrowserSupabaseClient();
      await signOutUser(supabase);
      setClientAuthOverride({
        isAuthenticated: false,
        userDisplayName: null,
      });
      onSignedOut?.();
    } finally {
      setIsSigningOut(false);
    }
  }, [onSignedOut]);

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
    isAuthenticated,
    userDisplayName,
    isSigningOut,
    setGuestPreviewName,
    setActiveDemoTemplate,
    setPricingAudience,
    toggleFaq,
    toggleMobileMenu,
    closeMobileMenu,
    handleSignOut,
  };
}
