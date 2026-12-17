export type BrandLogoVariant = 'dark' | 'light';
export type BrandLogoSize = 'sm' | 'md' | 'lg';

export interface BrandLogoProps {
  variant?: BrandLogoVariant;
  showWordmark?: boolean;
  size?: BrandLogoSize;
  className?: string;
}
