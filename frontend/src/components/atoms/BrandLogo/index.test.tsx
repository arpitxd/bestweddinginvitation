import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { BrandLogo } from './index';

describe('BrandLogo atom', () => {
  it('renders custom SVG crest and BestWeddingInvitation wordmark by default', () => {
    const { container } = render(<BrandLogo />);

    expect(screen.getByText('BestWeddingInvitation')).toBeInTheDocument();
    expect(container.querySelector('svg')).toBeInTheDocument();
    expect(container.firstChild).toHaveClass('ui-brand-logo--dark');
  });

  it('supports light variant and showWordmark={false}', () => {
    const { container } = render(
      <BrandLogo variant="light" showWordmark={false} size="lg" />
    );

    expect(
      screen.queryByText('BestWeddingInvitation')
    ).not.toBeInTheDocument();
    expect(container.querySelector('svg')).toBeInTheDocument();
    expect(container.firstChild).toHaveClass('ui-brand-logo--light');
    expect(container.firstChild).toHaveClass('ui-brand-logo--lg');
  });
});
