import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { getTemplateEntry } from '@/templates/registry';
import { TemplateCatalogCard } from './index';

describe('TemplateCatalogCard molecule', () => {
  it('displays template metadata, price, credit hint, demo link, and Use Template action', () => {
    const onUseTemplate = vi.fn();
    const meta = getTemplateEntry('royal-heritage').meta;

    render(
      <TemplateCatalogCard
        template={meta}
        workspaceCreditsBalance={2}
        onUseTemplate={onUseTemplate}
      />
    );

    expect(screen.getByText('Royal Heritage')).toBeInTheDocument();
    expect(screen.getByText('Royal & Palace')).toBeInTheDocument();
    expect(screen.getByText('₹2,999')).toBeInTheDocument();
    expect(screen.getByText('or 1 Credit')).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /Live Demo/i })).toHaveAttribute(
      'href',
      '/demo/royal-heritage?to=Rahul%20Sharma'
    );

    fireEvent.click(screen.getByRole('button', { name: /Use Template/i }));
    expect(onUseTemplate).toHaveBeenCalledWith('royal-heritage');
  });
});
