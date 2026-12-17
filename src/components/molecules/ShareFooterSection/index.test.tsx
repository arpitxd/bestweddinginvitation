import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { ShareFooterSection } from './index';

describe('ShareFooterSection molecule', () => {
  it('renders share actions, calendar trigger, and branding footer', () => {
    const onCopyLink = vi.fn();
    const onDownloadIcs = vi.fn();

    render(
      <ShareFooterSection
        whatsAppHref="https://wa.me/?text=Hello"
        copiedLink={false}
        footerText="Curated by Atelier Vows & Co."
        onCopyLink={onCopyLink}
        onDownloadIcs={onDownloadIcs}
      />
    );

    expect(
      screen.getByRole('link', { name: /Share on WhatsApp/i })
    ).toHaveAttribute('href', 'https://wa.me/?text=Hello');
    expect(screen.getByText('Curated by Atelier Vows & Co.')).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: /Add to Calendar/i }));
    fireEvent.click(screen.getByRole('button', { name: /Copy Link/i }));

    expect(onDownloadIcs).toHaveBeenCalledTimes(1);
    expect(onCopyLink).toHaveBeenCalledTimes(1);
  });
});
