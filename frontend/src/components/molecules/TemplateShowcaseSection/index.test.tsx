import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { TEMPLATE_SHOWCASE_ITEMS } from '@/lib/marketing/landingData';
import { TemplateShowcaseSection } from './index';

describe('TemplateShowcaseSection molecule', () => {
  it('renders all 3 templates with personalized Live Demo links', () => {
    render(
      <TemplateShowcaseSection
        items={TEMPLATE_SHOWCASE_ITEMS}
        guestPreviewName="Rahul Sharma"
      />
    );

    expect(screen.getByText('Royal Heritage')).toBeInTheDocument();
    expect(screen.getByText('Ivory Minimalist')).toBeInTheDocument();
    expect(screen.getByText('Temple Lotus')).toBeInTheDocument();
    expect(screen.getByText('Sunset Vows')).toBeInTheDocument();
    expect(screen.getByText('Coastal Breeze')).toBeInTheDocument();
    expect(screen.getByText('Nikah Emerald')).toBeInTheDocument();

    const demoLinks = screen.getAllByRole('link', { name: /Live Demo/i });
    expect(demoLinks).toHaveLength(6);
    expect(demoLinks[0]).toHaveAttribute(
      'href',
      '/demo/royal-heritage?to=Rahul%20Sharma'
    );

    const useTemplateLinks = screen.getAllByRole('link', {
      name: /Use Template/i,
    });
    expect(useTemplateLinks).toHaveLength(6);
    expect(useTemplateLinks[0]).toHaveAttribute(
      'href',
      '/start?template=royal-heritage'
    );
    expect(useTemplateLinks[4]).toHaveAttribute(
      'href',
      '/start?template=coastal-breeze'
    );

    expect(
      screen.getByRole('link', { name: /Browse All Templates/i })
    ).toHaveAttribute('href', '/templates');
  });
});
