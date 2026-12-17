import type { Metadata } from 'next';
import {
  Alex_Brush,
  Cormorant_Garamond,
  Great_Vibes,
  Playfair_Display,
  Plus_Jakarta_Sans,
} from 'next/font/google';
import { BRAND } from '@/lib/brand';
import { getSiteUrl } from '@/lib/env';
import './globals.css';
import '@/styles/components.scss';

const playfairDisplay = Playfair_Display({
  subsets: ['latin'],
  weight: ['500', '600', '700'],
  variable: '--font-serif-display',
  display: 'swap',
});

const cormorantGaramond = Cormorant_Garamond({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-editorial',
  display: 'swap',
});

const greatVibes = Great_Vibes({
  subsets: ['latin'],
  weight: ['400'],
  variable: '--font-script',
  display: 'swap',
});

const alexBrush = Alex_Brush({
  subsets: ['latin'],
  weight: ['400'],
  variable: '--font-script-editorial',
  display: 'swap',
});

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-sans-ui',
  display: 'swap',
});

export const metadata: Metadata = {
  metadataBase: new URL(getSiteUrl()),
  title: `${BRAND.name} | Interactive Digital Wedding Invitations`,
  description: BRAND.tagline,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const fontVariables = [
    playfairDisplay.variable,
    cormorantGaramond.variable,
    greatVibes.variable,
    alexBrush.variable,
    plusJakartaSans.variable,
  ].join(' ');

  return (
    <html lang="en" className={`h-full antialiased ${fontVariables}`}>
      <body className="min-h-full flex flex-col bg-[#faf6f0] text-[#21161b]">
        {children}
      </body>
    </html>
  );
}
