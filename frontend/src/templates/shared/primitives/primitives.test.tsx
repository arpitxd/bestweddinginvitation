import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import {
  DoorRevealSplash,
  EnvelopeSealSplash,
  InviteEnvelopeCard,
  OurFamiliesSection,
  PhotoFrame,
  RsvpConfettiBurst,
} from './index';

describe('Luxury Template Primitives', () => {
  it('DoorRevealSplash displays blessing, guest personalization, and calls onOpen', () => {
    const onOpen = vi.fn();
    render(
      <DoorRevealSplash
        doorStyle="royal-wood"
        crestIcon="ganesha"
        blessingText="|| Shree Ganeshay Namah ||"
        partner1Name="Aarav"
        partner2Name="Meera"
        formattedDate="12 Dec 2026"
        guestName="Anjali Mehta"
        hasMusic
        onOpen={onOpen}
      />
    );

    expect(screen.getByText('|| Shree Ganeshay Namah ||')).toBeInTheDocument();
    expect(screen.getByText('Warmly inviting Anjali Mehta')).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: 'Open Invitation' }));
    expect(onOpen).toHaveBeenCalledTimes(1);
  });

  it('EnvelopeSealSplash renders editorial seal button and triggers onOpen', () => {
    const onOpen = vi.fn();
    render(
      <EnvelopeSealSplash
        envelopeTone="sage-botanical"
        sealText="Together With Our Families"
        partner1Name="Kabir"
        partner2Name="Ananya"
        formattedDate="20 Jan 2027"
        guestName={null}
        hasMusic={false}
        onOpen={onOpen}
      />
    );

    expect(screen.getByText('Together With Our Families')).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: 'Open Invitation' }));
    expect(onOpen).toHaveBeenCalledTimes(1);
  });

  it('InviteEnvelopeCard toggles envelope letter state and renders pinned Polaroid', () => {
    render(
      <InviteEnvelopeCard
        tone="sage-linen"
        coupleNames="Kabir & Ananya"
        formattedDate="20 Jan 2027"
        venueName="Sunder Nursery"
        heroPhotoUrl="https://example.com/hero.jpg"
      />
    );

    expect(screen.getByAltText('Kabir & Ananya keepsake portrait')).toBeInTheDocument();
    const toggle = screen.getByRole('button', { name: 'Tuck Card Into Envelope' });
    expect(toggle).toHaveAttribute('aria-expanded', 'true');

    fireEvent.click(toggle);
    expect(
      screen.getByRole('button', { name: 'Pull Invitation Card' })
    ).toHaveAttribute('aria-expanded', 'false');
  });

  it('PhotoFrame renders shaped portrait container and RsvpConfettiBurst renders when active', () => {
    const { container } = render(
      <>
        <PhotoFrame
          src="https://example.com/couple.jpg"
          alt="Couple"
          shape="mughal-arch"
          caption="Couple Portrait"
        />
        <RsvpConfettiBurst active palette={['#d4af37', '#4f6354']} />
      </>
    );

    expect(container.querySelector('.prim-photo-frame--mughal-arch')).toBeInTheDocument();
    expect(screen.getByText('Couple Portrait')).toBeInTheDocument();
    expect(container.querySelectorAll('.prim-confetti__piece').length).toBeGreaterThan(0);
  });

  it('OurFamiliesSection renders Best Compliments From, Warm Regards, and Inviting With Great Pleasure', () => {
    render(
      <OurFamiliesSection
        tone="plum"
        families={{
          bestComplimentsFrom: ['Mr. Dharma Dugal - Mrs. Sunita Dugal'],
          warmRegards: ['Mr. Vijay Ahuja - Mrs. Namrata Ahuja'],
          invitingWithPleasure: ['Mr. Vivan Mehta - Mrs. Aashita Mehta'],
        }}
      />
    );

    expect(screen.getByText('Our Families')).toBeInTheDocument();
    expect(screen.getByText('Best Compliments From')).toBeInTheDocument();
    expect(screen.getByText('Warm Regards')).toBeInTheDocument();
    expect(screen.getByText('Inviting With Great Pleasure')).toBeInTheDocument();
    expect(
      screen.getByText('Mr. Dharma Dugal - Mrs. Sunita Dugal')
    ).toBeInTheDocument();
  });

  it('OurFamiliesSection falls back to couple parent defaults when families is missing, and hides when disabled', () => {
    const couple = {
      partner1Name: 'Aarav Singhania',
      partner1Parents: 'Son of Vikram & Sunita Singhania',
      partner2Name: 'Meera Kapoor',
      partner2Parents: 'Daughter of Rajesh & Kavita Kapoor',
    };

    const { rerender } = render(
      <OurFamiliesSection tone="ivory" couple={couple} />
    );

    expect(screen.getByText('Our Families')).toBeInTheDocument();
    expect(screen.getByText('Rajesh & Kavita Kapoor')).toBeInTheDocument();
    expect(
      screen.getByText(/Kapoor & Singhania Families/)
    ).toBeInTheDocument();

    rerender(
      <OurFamiliesSection
        tone="ivory"
        couple={couple}
        families={{ enabled: false }}
      />
    );
    expect(screen.queryByText('Our Families')).not.toBeInTheDocument();
  });
});
