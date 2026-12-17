export interface LandingNavbarProps {
  mobileMenuOpen: boolean;
  isAuthenticated?: boolean;
  userDisplayName?: string | null;
  isSigningOut?: boolean;
  onSignOut?: () => void;
  onToggleMobileMenu: () => void;
  onCloseMobileMenu: () => void;
}
