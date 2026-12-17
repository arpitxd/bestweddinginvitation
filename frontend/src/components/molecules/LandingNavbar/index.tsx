'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import {
  ChevronDown,
  LayoutDashboard,
  LogOut,
  Menu,
  Sparkles,
  User,
  X,
} from 'lucide-react';
import { BrandLogo } from '@/components/atoms/BrandLogo';
import type { LandingNavbarProps } from './types';

function getUserInitial(displayName: string | null | undefined): string | null {
  if (!displayName) return null;
  const match = displayName.trim().match(/[a-zA-Z0-9]/);
  return match ? match[0].toUpperCase() : null;
}

export function LandingNavbar({
  mobileMenuOpen,
  isAuthenticated = false,
  userDisplayName = null,
  isSigningOut = false,
  onSignOut,
  onToggleMobileMenu,
  onCloseMobileMenu,
}: LandingNavbarProps) {
  const [accountMenuOpen, setAccountMenuOpen] = useState(false);
  const accountMenuRef = useRef<HTMLDivElement | null>(null);
  const userInitial = getUserInitial(userDisplayName);

  useEffect(() => {
    if (!accountMenuOpen) {
      return;
    }

    const handleMouseDown = (event: MouseEvent) => {
      if (
        accountMenuRef.current &&
        !accountMenuRef.current.contains(event.target as Node)
      ) {
        setAccountMenuOpen(false);
      }
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setAccountMenuOpen(false);
      }
    };

    document.addEventListener('mousedown', handleMouseDown);
    document.addEventListener('keydown', handleKeyDown);

    return () => {
      document.removeEventListener('mousedown', handleMouseDown);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [accountMenuOpen]);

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
          {isAuthenticated ? (
            <>
              <Link
                href="/dashboard"
                className="inline-flex h-9 items-center gap-1.5 rounded-xl bg-[#2f1422] px-4 text-sm font-semibold whitespace-nowrap text-[#fbf7f0] hover:bg-[#411d30]"
              >
                <LayoutDashboard className="h-3.5 w-3.5" aria-hidden="true" />
                <span>My Dashboard</span>
              </Link>

              <div ref={accountMenuRef} className="ui-landing-nav__account">
                <button
                  type="button"
                  aria-label="Account menu"
                  aria-haspopup="menu"
                  aria-expanded={accountMenuOpen}
                  onClick={() => setAccountMenuOpen((prev) => !prev)}
                  className="ui-landing-nav__avatar-btn"
                >
                  <span className="ui-landing-nav__avatar-circle">
                    {userInitial ?? (
                      <User className="h-3.5 w-3.5" aria-hidden="true" />
                    )}
                  </span>
                  <ChevronDown
                    className={`h-3.5 w-3.5 text-[#6b5a62] transition-transform ${
                      accountMenuOpen ? 'rotate-180' : ''
                    }`}
                    aria-hidden="true"
                  />
                </button>

                {accountMenuOpen && (
                  <div
                    role="menu"
                    aria-label="Account options"
                    className="ui-landing-nav__dropdown"
                  >
                    {userDisplayName && (
                      <div className="mb-1 border-b border-[#f0e7db] px-3 py-2">
                        <p className="text-[11px] font-semibold uppercase tracking-wider text-[#8b7b82]">
                          Signed in as
                        </p>
                        <p className="mt-0.5 break-all text-xs font-semibold text-[#26141d]">
                          {userDisplayName}
                        </p>
                      </div>
                    )}

                    <Link
                      href="/dashboard"
                      role="menuitem"
                      onClick={() => setAccountMenuOpen(false)}
                      className="flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-medium text-[#26141d] hover:bg-[#faf6f0]"
                    >
                      <LayoutDashboard
                        className="h-4 w-4 text-[#7d5320]"
                        aria-hidden="true"
                      />
                      <span>My Dashboard</span>
                    </Link>

                    <Link
                      href="/templates"
                      role="menuitem"
                      onClick={() => setAccountMenuOpen(false)}
                      className="flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-medium text-[#26141d] hover:bg-[#faf6f0]"
                    >
                      <Sparkles
                        className="h-4 w-4 text-[#7d5320]"
                        aria-hidden="true"
                      />
                      <span>Browse Templates</span>
                    </Link>

                    {onSignOut && (
                      <div className="mt-1 border-t border-[#f0e7db] pt-1">
                        <button
                          type="button"
                          role="menuitem"
                          disabled={isSigningOut}
                          onClick={() => {
                            setAccountMenuOpen(false);
                            onSignOut();
                          }}
                          className="flex w-full cursor-pointer items-center gap-2 rounded-lg px-3 py-2 text-left text-sm font-semibold text-[#8c2d3c] hover:bg-[#fdf3f4] disabled:opacity-60"
                        >
                          <LogOut className="h-4 w-4" aria-hidden="true" />
                          <span>
                            {isSigningOut ? 'Signing Out...' : 'Sign Out'}
                          </span>
                        </button>
                      </div>
                    )}
                  </div>
                )}
              </div>
            </>
          ) : (
            <>
              <Link
                href="/login"
                className="inline-flex h-9 items-center rounded-xl px-3.5 text-sm font-semibold whitespace-nowrap text-[#3b2730] hover:bg-[#f2ebe1] hover:text-[#26141d]"
              >
                Sign In
              </Link>
              <Link
                href="/dashboard"
                className="inline-flex h-9 items-center rounded-xl bg-[#2f1422] px-4 text-sm font-semibold whitespace-nowrap text-[#fbf7f0] hover:bg-[#411d30]"
              >
                Start Building Free
              </Link>
            </>
          )}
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
          {isAuthenticated && userDisplayName && (
            <div className="rounded-xl border border-[#eadfd1] bg-[#faf6f0] px-3.5 py-2.5">
              <p className="text-[11px] font-semibold uppercase tracking-wider text-[#8b7b82]">
                Signed in as
              </p>
              <p className="mt-0.5 break-all text-xs font-semibold text-[#26141d]">
                {userDisplayName}
              </p>
            </div>
          )}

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
            {isAuthenticated ? (
              <>
                <Link
                  href="/dashboard"
                  onClick={onCloseMobileMenu}
                  className="inline-flex h-10 items-center justify-center gap-1.5 rounded-xl bg-[#2f1422] text-sm font-semibold whitespace-nowrap text-[#fbf7f0]"
                >
                  <LayoutDashboard className="h-4 w-4" aria-hidden="true" />
                  <span>My Dashboard</span>
                </Link>
                {onSignOut && (
                  <button
                    type="button"
                    disabled={isSigningOut}
                    onClick={() => {
                      onCloseMobileMenu();
                      onSignOut();
                    }}
                    className="inline-flex h-10 cursor-pointer items-center justify-center gap-1.5 rounded-xl border border-[#dfd6cb] bg-white text-sm font-semibold whitespace-nowrap text-[#26141d] disabled:opacity-60"
                  >
                    <LogOut className="h-4 w-4" aria-hidden="true" />
                    <span>{isSigningOut ? 'Signing Out...' : 'Sign Out'}</span>
                  </button>
                )}
              </>
            ) : (
              <>
                <Link
                  href="/login"
                  onClick={onCloseMobileMenu}
                  className="inline-flex h-10 items-center justify-center rounded-xl border border-[#dfd6cb] bg-white text-sm font-semibold whitespace-nowrap text-[#26141d]"
                >
                  Sign In
                </Link>
                <Link
                  href="/dashboard"
                  onClick={onCloseMobileMenu}
                  className="inline-flex h-10 items-center justify-center rounded-xl bg-[#2f1422] text-sm font-semibold whitespace-nowrap text-[#fbf7f0]"
                >
                  Start Building Free
                </Link>
              </>
            )}
          </div>
        </nav>
      )}
    </header>
  );
}
