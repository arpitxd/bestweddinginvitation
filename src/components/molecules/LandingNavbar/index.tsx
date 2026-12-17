'use client';

import Link from 'next/link';
import { Menu, X } from 'lucide-react';
import { BrandLogo } from '@/components/atoms/BrandLogo';
import type { LandingNavbarProps } from './types';

export function LandingNavbar({
  mobileMenuOpen,
  onToggleMobileMenu,
  onCloseMobileMenu,
}: LandingNavbarProps) {
  return (
    <header className="ui-landing-nav">
      <div className="ui-landing-nav__inner">
        <Link href="/" className="ui-landing-nav__brand">
          <BrandLogo variant="dark" size="md" />
        </Link>

        <nav className="ui-landing-nav__links" aria-label="Primary navigation">
          <Link href="/templates" className="ui-landing-nav__link">
            Templates
          </Link>
          <a href="#how-it-works" className="ui-landing-nav__link">
            How It Works
          </a>
          <a href="#planners" className="ui-landing-nav__link">
            For Planners
          </a>
          <a href="#pricing" className="ui-landing-nav__link">
            Pricing
          </a>
        </nav>

        <div className="ui-landing-nav__actions">
          <Link
            href="/login"
            className="inline-flex h-9 items-center rounded-xl border border-[#dfd6cb] bg-white px-4 text-sm font-semibold text-[#26141d] hover:bg-[#faf6f0]"
          >
            Sign In
          </Link>
          <Link
            href="/dashboard"
            className="inline-flex h-9 items-center rounded-xl bg-[#2f1422] px-4 text-sm font-semibold text-[#fbf7f0] hover:bg-[#411d30]"
          >
            Start Building Free
          </Link>
        </div>

        <button
          type="button"
          className="ui-landing-nav__menu-btn"
          aria-label="Toggle navigation menu"
          aria-expanded={mobileMenuOpen}
          onClick={onToggleMobileMenu}
        >
          {mobileMenuOpen ? (
            <X className="h-5 w-5" aria-hidden="true" />
          ) : (
            <Menu className="h-5 w-5" aria-hidden="true" />
          )}
        </button>
      </div>

      {mobileMenuOpen && (
        <nav
          className="ui-landing-nav__mobile-drawer"
          aria-label="Mobile navigation"
        >
          <Link
            href="/templates"
            onClick={onCloseMobileMenu}
            className="ui-landing-nav__link py-1"
          >
            Templates
          </Link>
          <a
            href="#how-it-works"
            onClick={onCloseMobileMenu}
            className="ui-landing-nav__link py-1"
          >
            How It Works
          </a>
          <a
            href="#planners"
            onClick={onCloseMobileMenu}
            className="ui-landing-nav__link py-1"
          >
            For Planners
          </a>
          <a
            href="#pricing"
            onClick={onCloseMobileMenu}
            className="ui-landing-nav__link py-1"
          >
            Pricing
          </a>
          <div className="flex flex-col gap-2 pt-2">
            <Link
              href="/login"
              onClick={onCloseMobileMenu}
              className="inline-flex h-10 items-center justify-center rounded-xl border border-[#dfd6cb] bg-white text-sm font-semibold text-[#26141d]"
            >
              Sign In
            </Link>
            <Link
              href="/dashboard"
              onClick={onCloseMobileMenu}
              className="inline-flex h-10 items-center justify-center rounded-xl bg-[#2f1422] text-sm font-semibold text-[#fbf7f0]"
            >
              Start Building Free
            </Link>
          </div>
        </nav>
      )}
    </header>
  );
}
