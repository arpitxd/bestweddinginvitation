import { Suspense } from 'react';
import type { Metadata } from 'next';
import { BuilderLoadingSkeleton } from '@/components/molecules/BuilderLoadingSkeleton';
import { BRAND } from '@/lib/brand';
import { StartBuilderView } from './StartBuilderView';

export const metadata: Metadata = {
  title: `Preparing Your Invitation Studio | ${BRAND.name}`,
  robots: { index: false, follow: false },
};

export default function StartBuilderPage() {
  return (
    <Suspense fallback={<BuilderLoadingSkeleton />}>
      <StartBuilderView />
    </Suspense>
  );
}
