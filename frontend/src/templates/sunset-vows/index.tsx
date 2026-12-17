'use client';
/* eslint-disable @next/next/no-img-element */

import { useEffect, useMemo, useState, type ReactNode } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import {
  Car,
  CheckCircle2,
  ExternalLink,
  MapPin,
  Plane,
  Radio,
  TrainFront,
} from 'lucide-react';
import { InviteGreetingPill } from '@/components/atoms/InviteGreetingPill';
import { GalleryLightboxSection } from '@/components/molecules/GalleryLightboxSection';
import { ShareFooterSection } from '@/components/molecules/ShareFooterSection';
import { buildWeddingMonthGrid } from '@/lib/invite/calendarMonth';
import { formatEventDateTime } from '@/lib/invite/formatters';
import {
  AmbientParticles,
  RsvpConfettiBurst,
} from '@/templates/shared/primitives';
import { TemplateShellChrome } from '@/templates/shared/TemplateShellChrome';
import type { TemplateComponentProps } from '@/templates/shared/types';

const LUXURY_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

function resolveAsset(
  candidate: string | undefined,
  fallback: string
): string {
  if (!candidate || candidate.endsWith('.svg')) {
    return fallback;
  }
  return candidate;
}

function splitHeroDate(iso: string, fallbackFormatted: string): {
  weekday: string;
  dayMonthYear: string;
} {
  const parsed = new Date(iso);
  if (Number.isNaN(parsed.getTime())) {
    return { weekday: 'WEDDING DAY', dayMonthYear: fallbackFormatted };
  }

  const weekday = new Intl.DateTimeFormat('en-IN', {
    weekday: 'long',
    timeZone: 'Asia/Kolkata',
  })
    .format(parsed)
    .toUpperCase();

  const day = new Intl.DateTimeFormat('en-IN', {
    day: 'numeric',
    timeZone: 'Asia/Kolkata',
  }).format(parsed);

  const month = new Intl.DateTimeFormat('en-IN', {
    month: 'long',
    timeZone: 'Asia/Kolkata',
  })
    .format(parsed)
    .toUpperCase();

  const year = new Intl.DateTimeFormat('en-IN', {
    year: 'numeric',
    timeZone: 'Asia/Kolkata',
  }).format(parsed);

  return { weekday, dayMonthYear: `${day} ${month} ${year}` };
}

function extractSurname(fullName: string): string {
  const parts = fullName.trim().split(/\s+/);
  return parts.length > 1 ? parts[parts.length - 1] : fullName;
}

function RevealBlock({
  children,
  className = '',
  delay = 0,
  y = 22,
  scale = 1,
  disabled = false,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
  y?: number;
  scale?: number;
  disabled?: boolean;
}) {
  if (disabled) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y, scale }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, amount: 0.14 }}
      transition={{ duration: 0.68, delay, ease: LUXURY_EASE }}
    >
      {children}
    </motion.div>
  );
}

function AnimatedScriptName({
  text,
  startDelay,
  instant,
}: {
  text: string;
  startDelay: number;
  instant: boolean;
}) {
  if (instant) {
    return <span>{text}</span>;
  }

  return (
    <span aria-label={text}>
      {Array.from(text).map((char, idx) => (
        <motion.span
          key={`${text}-${idx}`}
          aria-hidden="true"
          className="sv-hero__char"
          initial={{ opacity: 0, y: 12, filter: 'blur(4px)' }}
          animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
          transition={{
            duration: 0.45,
            delay: startDelay + idx * 0.045,
            ease: LUXURY_EASE,
          }}
        >
          {char === ' ' ? '\u00A0' : char}
        </motion.span>
      ))}
    </span>
  );
}

function SunsetDoorSplash({
  onOpen,
}: {
  onOpen: () => void;
}) {
  return (
    <motion.div
      className="sv-door-splash"
      role="region"
      aria-label="Opening wedding doors"
      initial={{ opacity: 1 }}
      exit={{
        opacity: 0,
        transition: { duration: 0.45, delay: 0.48, ease: 'easeOut' },
      }}
    >
      <div className="sv-door-splash__frame">
        <div className="sv-door-splash__stage">
          {/* Warm radial seam flash when doors part */}
          <motion.div
            className="sv-door-splash__flash"
            aria-hidden="true"
            initial={{ opacity: 0, scale: 0.4 }}
            exit={{
              opacity: [0, 0.85, 0],
              scale: [0.5, 1.5, 2.1],
              transition: { duration: 0.65, ease: 'easeOut' },
            }}
          />

          <motion.div
            className="sv-door-splash__leaf sv-door-splash__leaf--left"
            initial={{ rotateY: 0 }}
            exit={{
              rotateY: -102,
              transition: { duration: 0.78, ease: LUXURY_EASE },
            }}
          />
          <motion.div
            className="sv-door-splash__leaf sv-door-splash__leaf--right"
            initial={{ rotateY: 0 }}
            exit={{
              rotateY: 102,
              transition: { duration: 0.78, ease: LUXURY_EASE },
            }}
          />

          {/* Concentric golden pulse rings + tap gesture cue */}
          <motion.div
            className="sv-door-splash__seal-wrap"
            exit={{
              opacity: 0,
              scale: 0.86,
              transition: { duration: 0.22, ease: 'easeOut' },
            }}
          >
            <span className="sv-door-splash__ripple sv-door-splash__ripple--1" aria-hidden="true" />
            <span className="sv-door-splash__ripple sv-door-splash__ripple--2" aria-hidden="true" />

            <motion.button
              type="button"
              aria-label="Open Invitation"
              onClick={onOpen}
              className="sv-door-splash__seal"
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.96 }}
            >
              <span className="sv-door-splash__seal-inner">
                <span>OPEN</span>
                <span>INVITE</span>
              </span>
            </motion.button>

            <svg
              viewBox="0 0 36 44"
              className="sv-door-splash__hand"
              aria-hidden="true"
            >
              <path
                d="M15 36 L14 23 C14 21 15.5 20 17 20 C18.5 20 19.5 21 19.5 23 L19.5 27 C21 25.5 23.5 25.8 24.2 27.5 C25.8 26.2 28.2 26.8 28.5 28.8 C30 28 31.8 29 31.8 31.2 L31.2 37.5 C30.8 40.5 28.2 42 24.5 42 C20.5 42 17 40 15 36 Z"
                fill="none"
                stroke="#f8e3ae"
                strokeWidth="1.6"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path
                d="M16.5 14 L16.5 9 M11.5 16 L8.5 13 M21.5 16 L24.5 13"
                stroke="#f8e3ae"
                strokeWidth="1.5"
                strokeLinecap="round"
              />
            </svg>
          </motion.div>
        </div>
      </div>
    </motion.div>
  );
}

function BougainvilleaCorner({
  position,
  instant = false,
}: {
  position: 'top-right' | 'bottom-left';
  instant?: boolean;
}) {
  const svg = (
    <svg viewBox="0 0 180 180" className="sv-floral__svg" aria-hidden="true">
      <g opacity="0.92">
        <path
          d="M174 12 C136 28 106 60 74 114"
          fill="none"
          stroke="#6b5036"
          strokeWidth="1.6"
          strokeLinecap="round"
        />
        <path
          d="M150 26 C122 24 94 34 62 56"
          fill="none"
          stroke="#6b5036"
          strokeWidth="1.2"
          strokeLinecap="round"
        />
        <ellipse
          cx="126"
          cy="44"
          rx="11"
          ry="4.5"
          transform="rotate(-35 126 44)"
          fill="#6e7f3a"
          opacity="0.82"
        />
        <ellipse
          cx="102"
          cy="72"
          rx="10"
          ry="4"
          transform="rotate(-55 102 72)"
          fill="#556429"
          opacity="0.85"
        />
        <ellipse
          cx="82"
          cy="44"
          rx="9"
          ry="3.8"
          transform="rotate(-18 82 44)"
          fill="#6e7f3a"
          opacity="0.78"
        />
        <ellipse
          cx="148"
          cy="70"
          rx="10"
          ry="4.2"
          transform="rotate(24 148 70)"
          fill="#556429"
          opacity="0.8"
        />
        <g fill="#b5204d">
          <circle cx="152" cy="24" r="9.5" opacity="0.88" />
          <circle cx="138" cy="18" r="7.5" opacity="0.75" />
          <circle cx="162" cy="36" r="8" opacity="0.82" />
          <circle cx="122" cy="38" r="8.5" opacity="0.86" />
          <circle cx="110" cy="54" r="7" opacity="0.78" />
          <circle cx="136" cy="56" r="7.5" opacity="0.85" />
          <circle cx="96" cy="40" r="6.5" opacity="0.72" />
          <circle cx="88" cy="90" r="6" opacity="0.7" />
        </g>
        <g fill="#df4b78">
          <circle cx="146" cy="28" r="5" opacity="0.85" />
          <circle cx="126" cy="32" r="4.5" opacity="0.8" />
          <circle cx="158" cy="42" r="4.2" opacity="0.82" />
          <circle cx="112" cy="48" r="4.5" opacity="0.76" />
          <circle cx="72" cy="54" r="4" opacity="0.68" />
        </g>
        <g fill="#f8e6bd">
          <circle cx="151" cy="25" r="1.4" />
          <circle cx="122" cy="38" r="1.2" />
          <circle cx="136" cy="56" r="1.2" />
          <circle cx="162" cy="36" r="1.1" />
        </g>
      </g>
    </svg>
  );

  if (instant) {
    return <div className={`sv-floral sv-floral--${position}`}>{svg}</div>;
  }

  return (
    <motion.div
      className={`sv-floral sv-floral--${position}`}
      initial={{ opacity: 0, scale: 0.86 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true, amount: 0.1 }}
      transition={{ duration: 0.75, ease: LUXURY_EASE }}
    >
      {svg}
    </motion.div>
  );
}

export function SunsetVowsTemplate(props: TemplateComponentProps) {
  const {
    invitation,
    events,
    guestName,
    mode,
    isOpen,
    embeddedPreview,
    formattedDate,
    coupleTitle,
    embedVideoUrl,
    galleryUrls,
    footerText,
    onOpen,
    countdown,
    rsvp,
    share,
    lightbox,
  } = props;

  const content = invitation.content_json;
  const prefersReducedMotion = useReducedMotion();
  const skipScrollReveal = Boolean(embeddedPreview || prefersReducedMotion);

  const [envelopeExpanded, setEnvelopeExpanded] = useState(true);
  const [hasScrolled, setHasScrolled] = useState(false);

  useEffect(() => {
    if (embeddedPreview || typeof window === 'undefined') {
      return;
    }
    const handleScroll = () => {
      if (window.scrollY > 36) {
        setHasScrolled(true);
      }
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [embeddedPreview]);

  const heroImageUrl = resolveAsset(
    content.couple.heroPhotoUrl,
    '/templates/sunset-vows/hero-lake-palace.webp'
  );
  const brideImageUrl = resolveAsset(
    content.couple.partner2PhotoUrl,
    '/templates/sunset-vows/bride-portrait.webp'
  );
  const groomImageUrl = resolveAsset(
    content.couple.partner1PhotoUrl,
    '/templates/sunset-vows/groom-portrait.webp'
  );

  const realGallery = useMemo(() => {
    const cleaned = galleryUrls.filter((url) => !url.endsWith('.svg'));
    if (cleaned.length > 0) {
      return cleaned;
    }
    return [
      '/templates/sunset-vows/couple-polaroid.webp',
      '/templates/sunset-vows/hero-lake-palace.webp',
      '/templates/sunset-vows/bride-portrait.webp',
      '/templates/sunset-vows/groom-portrait.webp',
    ];
  }, [galleryUrls]);

  const polaroidUrl =
    realGallery[0] ?? '/templates/sunset-vows/couple-polaroid.webp';

  const heroDate = useMemo(
    () => splitHeroDate(content.primaryDateIso, formattedDate),
    [content.primaryDateIso, formattedDate]
  );

  const calendarGrid = useMemo(
    () => buildWeddingMonthGrid(content.primaryDateIso),
    [content.primaryDateIso]
  );

  const sortedEvents = useMemo(
    () => [...events].sort((a, b) => a.sort_order - b.sort_order),
    [events]
  );

  const mapQuery = encodeURIComponent(
    `${content.venueGuide.mainVenueName} ${content.venueGuide.address}`.trim()
  );
  const googleMapEmbedSrc = mapQuery
    ? `https://maps.google.com/maps?q=${mapQuery}&t=&z=14&ie=UTF8&iwloc=&output=embed`
    : null;

  const p1Surname = extractSurname(content.couple.partner1Name);
  const p2Surname = extractSurname(content.couple.partner2Name);
  const p1First = content.couple.partner1Name.split(' ')[0] || content.couple.partner1Name;
  const p2First = content.couple.partner2Name.split(' ')[0] || content.couple.partner2Name;

  const travelNotes = content.venueGuide.travelNotes ?? [];
  const instantHero = Boolean(embeddedPreview || prefersReducedMotion);
  const heroAnimateTrigger = isOpen ? 'visible' : 'hidden';

  return (
    <TemplateShellChrome
      templateClassName={`tpl-sunset-vows ${
        embeddedPreview ? 'tpl-sunset-vows--embedded' : ''
      }`}
      props={props}
      customSplash={<SunsetDoorSplash onOpen={onOpen} />}
    >
      <div className="sv-canvas">
        <div className="sv-stationery sv-jali-paper">
          {isOpen && !embeddedPreview && (
            <AmbientParticles kind="rose-petals" density="low" />
          )}

          {/* 1. Full-Bleed Lakefront Palace Sunset Hero with Choreographed Reveal */}
          <header className="sv-hero" aria-label="Wedding invitation hero">
            <motion.img
              src={heroImageUrl}
              alt={`${content.couple.partner2Name} and ${content.couple.partner1Name} wedding backdrop`}
              className="sv-hero__bg"
              initial={instantHero ? false : { scale: 1.07 }}
              animate={
                instantHero || isOpen ? { scale: 1 } : { scale: 1.07 }
              }
              transition={{ duration: 1.8, ease: LUXURY_EASE }}
            />
            <div className="sv-hero__veil" aria-hidden="true" />

            <div className="sv-hero__content" key={heroAnimateTrigger}>
              <motion.div
                className="sv-hero__sacred"
                initial={instantHero ? false : { opacity: 0, y: -10 }}
                animate={
                  instantHero || isOpen
                    ? { opacity: 1, y: 0 }
                    : { opacity: 0, y: -10 }
                }
                transition={{ duration: 0.65, delay: 0.25, ease: LUXURY_EASE }}
              >
                <svg
                  viewBox="0 0 48 48"
                  className="sv-hero__ganesh"
                  aria-hidden="true"
                >
                  <path
                    d="M24 6 C18 9 16 14 20 18 C15 19 12 24 16 29 C19 33 25 32 25 37 C25 40 22 42 18 41"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.9"
                    strokeLinecap="round"
                  />
                  <path
                    d="M24 6 C30 9 32 14 28 18 C33 19 35 23 32 28"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.9"
                    strokeLinecap="round"
                  />
                  <circle cx="24" cy="14" r="1.7" fill="currentColor" />
                  <path
                    d="M15 13 C12 10 10 13 12 17 M33 13 C36 10 38 13 36 17"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                  />
                </svg>
                <p className="sv-hero__shloka" lang="sa">
                  वक्रतुण्ड महाकाय सूर्यकोटि समप्रभ ।
                  <br />
                  निर्विघ्नं कुरु मे देव सर्वकार्येषु सर्वदा ॥
                </p>
              </motion.div>

              <span className="sr-only">
                Sunset Vows · Destination Edition
              </span>

              {guestName && (
                <div className="sv-hero__guest">
                  <InviteGreetingPill guestName={guestName} />
                </div>
              )}

              <motion.p
                className="sv-hero__kicker"
                initial={instantHero ? false : { opacity: 0, y: 12 }}
                animate={
                  instantHero || isOpen
                    ? { opacity: 1, y: 0 }
                    : { opacity: 0, y: 12 }
                }
                transition={{ duration: 0.55, delay: 0.42, ease: LUXURY_EASE }}
              >
                Together with their families
              </motion.p>

              <h1 className="sv-hero__names">
                {isOpen || instantHero ? (
                  <>
                    <AnimatedScriptName
                      text={p2First}
                      startDelay={0.55}
                      instant={instantHero}
                    />
                    <motion.span
                      className="sv-hero__amp"
                      initial={instantHero ? false : { opacity: 0, scale: 0.8 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{
                        duration: 0.4,
                        delay: 0.55 + p2First.length * 0.045,
                        ease: LUXURY_EASE,
                      }}
                    >
                      &amp;
                    </motion.span>
                    <AnimatedScriptName
                      text={p1First}
                      startDelay={0.65 + p2First.length * 0.045}
                      instant={instantHero}
                    />
                  </>
                ) : (
                  `${p2First} & ${p1First}`
                )}
              </h1>

              <motion.p
                className="sv-hero__sub"
                initial={instantHero ? false : { opacity: 0, y: 10 }}
                animate={
                  instantHero || isOpen
                    ? { opacity: 1, y: 0 }
                    : { opacity: 0, y: 10 }
                }
                transition={{ duration: 0.55, delay: 1.0, ease: LUXURY_EASE }}
              >
                invite you to celebrate their wedding
              </motion.p>

              <motion.div
                className="sv-hero__date-lockup"
                initial={instantHero ? false : { opacity: 0, y: 14 }}
                animate={
                  instantHero || isOpen
                    ? { opacity: 1, y: 0 }
                    : { opacity: 0, y: 14 }
                }
                transition={{ duration: 0.6, delay: 1.15, ease: LUXURY_EASE }}
              >
                <span className="sv-hero__weekday">{heroDate.weekday}</span>
                <span className="sv-hero__date-main">
                  {heroDate.dayMonthYear}
                </span>
              </motion.div>
            </div>

            {!embeddedPreview && isOpen && !hasScrolled && (
              <motion.div
                className="sv-hero__swipe-cue"
                aria-hidden="true"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 1.45, ease: LUXURY_EASE }}
              >
                <svg viewBox="0 0 28 36" className="sv-hero__swipe-hand">
                  <path
                    d="M14 6 L14 2 M9.5 7 L7 4.5 M18.5 7 L21 4.5"
                    stroke="currentColor"
                    strokeWidth="1.4"
                    strokeLinecap="round"
                  />
                  <path
                    d="M11 28 L10.5 16 C10.5 14.5 11.7 13.5 13 13.5 C14.3 13.5 15.2 14.5 15.2 16 L15.2 20 C16.5 18.8 18.4 19 19 20.5 C20.4 19.5 22.3 20 22.5 21.8 C23.8 21.2 25.2 22 25.2 23.8 L24.6 29 C24.2 31.6 22 33 18.8 33 C15.2 33 12.6 31.4 11 28 Z"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.4"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
                <span>SWIPE UP</span>
              </motion.div>
            )}

            <svg
              viewBox="0 0 480 96"
              preserveAspectRatio="none"
              className="sv-hero__arch-cutout"
              aria-hidden="true"
            >
              <path
                d="M0 96 V86 C115 86 185 36 240 12 C295 36 365 86 480 86 V96 Z"
                fill="#fbf8f2"
              />
              <path
                d="M0 86 C115 86 185 36 240 12 C295 36 365 86 480 86"
                fill="none"
                stroke="#d6ba88"
                strokeWidth="1.6"
              />
            </svg>
          </header>

          {/* 2. Two Hearts, One Horizon — The Couple */}
          <section
            className="sv-section sv-couple"
            aria-label="The bride and groom"
          >
            <BougainvilleaCorner position="top-right" instant={skipScrollReveal} />

            <div className="sv-couple__arch-frame">
              <RevealBlock disabled={skipScrollReveal} y={18}>
                <p className="sv-kicker">Two Hearts, One Horizon</p>
                <h2 className="sv-heading">The Couple</h2>
                <span className="sv-heart-mark" aria-hidden="true">
                  ♥
                </span>
                {content.couple.hashtag && (
                  <p className="sv-couple__hashtag">{content.couple.hashtag}</p>
                )}
              </RevealBlock>

              <RevealBlock
                disabled={skipScrollReveal}
                y={22}
                scale={0.95}
                delay={0.08}
              >
                <article className="sv-couple__person">
                  <div className="sv-couple__portrait-ring">
                    <img
                      src={brideImageUrl}
                      alt={content.couple.partner2Name}
                      className="sv-couple__portrait"
                    />
                  </div>
                  <span className="sv-couple__role">The Bride</span>
                  <h3 className="sv-couple__name">
                    {content.couple.partner2Name}
                  </h3>
                  <p className="sv-couple__parents">
                    {content.couple.partner2Parents}
                  </p>
                </article>
              </RevealBlock>

              <RevealBlock disabled={skipScrollReveal} y={10} delay={0.06}>
                <span className="sv-couple__ampersand" aria-hidden="true">
                  &amp;
                </span>
              </RevealBlock>

              <RevealBlock
                disabled={skipScrollReveal}
                y={22}
                scale={0.95}
                delay={0.08}
              >
                <article className="sv-couple__person">
                  <div className="sv-couple__portrait-ring">
                    <img
                      src={groomImageUrl}
                      alt={content.couple.partner1Name}
                      className="sv-couple__portrait"
                    />
                  </div>
                  <span className="sv-couple__role">The Groom</span>
                  <h3 className="sv-couple__name">
                    {content.couple.partner1Name}
                  </h3>
                  <p className="sv-couple__parents">
                    {content.couple.partner1Parents}
                  </p>
                </article>
              </RevealBlock>

              {(content.story.headline || content.story.message) && (
                <RevealBlock disabled={skipScrollReveal} y={18} delay={0.1}>
                  <div className="sv-couple__story">
                    {content.story.headline && (
                      <h3 className="sv-couple__story-title">
                        {content.story.headline}
                      </h3>
                    )}
                    {content.story.message && (
                      <p className="sv-couple__story-copy">
                        {content.story.message}
                      </p>
                    )}
                  </div>
                </RevealBlock>
              )}
            </div>
          </section>

          {/* 3. Mark Your Calendar — Sculpted Pearl & Swan Oval Frame */}
          <section
            className="sv-section sv-calendar"
            aria-label="Save the date calendar"
          >
            <RevealBlock disabled={skipScrollReveal} y={18}>
              <p className="sv-kicker">Mark Your Calendar</p>
              <h2 className="sv-heading">Save the Date</h2>
              <span className="sv-heart-mark" aria-hidden="true">
                ♥
              </span>
            </RevealBlock>

            <RevealBlock
              disabled={skipScrollReveal}
              y={24}
              scale={0.94}
              delay={0.1}
              className="w-full"
            >
              <div className="sv-calendar__mirror">
                <img
                  src="/templates/sunset-vows/calendar-swan-frame.png"
                  alt=""
                  aria-hidden="true"
                  className="sv-calendar__frame-img"
                />

                <div className="sv-calendar__overlay">
                  <h3 className="sv-calendar__month">
                    {calendarGrid.monthLabel}
                  </h3>
                  <div
                    className="sv-calendar__grid"
                    role="grid"
                    aria-label={calendarGrid.monthLabel}
                  >
                    {calendarGrid.weekdayLabels.map((wd) => (
                      <span
                        key={wd}
                        className="sv-calendar__weekday"
                        role="columnheader"
                      >
                        {wd}
                      </span>
                    ))}
                    {calendarGrid.cells.map((cell) => {
                      if (cell.dayNumber === null) {
                        return (
                          <span
                            key={cell.key}
                            className="sv-calendar__cell sv-calendar__cell--empty"
                            aria-hidden="true"
                          />
                        );
                      }
                      return (
                        <span
                          key={cell.key}
                          role="gridcell"
                          aria-selected={cell.isWeddingDay}
                          className={`sv-calendar__cell ${
                            cell.isWeddingDay ? 'sv-calendar__cell--wedding' : ''
                          }`}
                        >
                          {cell.isWeddingDay && (
                            <svg
                              viewBox="0 0 32 32"
                              className="sv-calendar__day-heart"
                              aria-hidden="true"
                            >
                              <path
                                d="M16 28C15.2 27.4 3.5 19.6 3.5 11.1C3.5 7.2 6.6 4.2 10.5 4.2C12.9 4.2 14.9 5.4 16 7.3C17.1 5.4 19.1 4.2 21.5 4.2C25.4 4.2 28.5 7.2 28.5 11.1C28.5 19.6 16.8 27.4 16 28Z"
                                fill="#6d1e2a"
                              />
                            </svg>
                          )}
                          <span className="sv-calendar__day-num">
                            {cell.dayNumber}
                          </span>
                        </span>
                      );
                    })}
                  </div>
                </div>
              </div>
            </RevealBlock>

            <RevealBlock
              disabled={skipScrollReveal}
              y={16}
              delay={0.14}
              className="w-full flex justify-center"
            >
              <div className="sv-countdown" aria-label="Wedding countdown">
                <div className="sv-countdown__cell">
                  <strong>{String(countdown.days).padStart(2, '0')}</strong>
                  <span>Days</span>
                </div>
                <div className="sv-countdown__cell">
                  <strong>{String(countdown.hours).padStart(2, '0')}</strong>
                  <span>Hours</span>
                </div>
                <div className="sv-countdown__cell">
                  <strong>{String(countdown.minutes).padStart(2, '0')}</strong>
                  <span>Mins</span>
                </div>
                <div className="sv-countdown__cell">
                  <strong>{String(countdown.seconds).padStart(2, '0')}</strong>
                  <span>Secs</span>
                </div>
              </div>
            </RevealBlock>
          </section>

          {/* 4. Our Wedding Timeline */}
          {sortedEvents.length > 0 && (
            <section
              className="sv-section sv-timeline"
              aria-label="Our wedding timeline"
            >
              <BougainvilleaCorner
                position="bottom-left"
                instant={skipScrollReveal}
              />

              <RevealBlock disabled={skipScrollReveal} y={18}>
                <h2 className="sv-heading sv-heading--script">
                  Our Wedding Timeline
                </h2>
              </RevealBlock>

              <div className="sv-timeline__list">
                {sortedEvents.map((evt, idx) => {
                  const { dateLabel, timeLabel } = formatEventDateTime(
                    evt.start_time
                  );

                  return (
                    <RevealBlock
                      key={evt.id}
                      disabled={skipScrollReveal}
                      y={24}
                      delay={Math.min(idx * 0.08, 0.28)}
                    >
                      <article className="sv-timeline__card">
                        <h3 className="sv-timeline__title">{evt.title}</h3>
                        <p className="sv-timeline__datetime">
                          {dateLabel.toUpperCase()}
                          {timeLabel
                            ? ` · ${timeLabel.toUpperCase()} ONWARDS`
                            : ''}
                        </p>
                        {evt.subtitle && (
                          <p className="sv-timeline__dress">{evt.subtitle}</p>
                        )}
                        {evt.description && (
                          <p className="sv-timeline__desc">{evt.description}</p>
                        )}
                        {evt.maps_url ? (
                          <a
                            href={evt.maps_url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="sv-timeline__venue-link"
                          >
                            {evt.venue_name}
                            {evt.venue_address ? `, ${evt.venue_address}` : ''}
                          </a>
                        ) : (
                          <p className="sv-timeline__venue-text">
                            {evt.venue_name}
                            {evt.venue_address ? `, ${evt.venue_address}` : ''}
                          </p>
                        )}
                      </article>
                    </RevealBlock>
                  );
                })}
              </div>
            </section>
          )}

          {/* 5. You're Invited — Rising Lace Letter + Swinging Polaroid + Pearl Bow */}
          <section
            className="sv-section sv-envelope"
            aria-label="Formal wedding invitation card"
          >
            <div className="sv-envelope__stage">
              <div className="sv-envelope__back" aria-hidden="true" />

              <motion.div
                className="sv-envelope__polaroid"
                initial={
                  skipScrollReveal
                    ? false
                    : { opacity: 0, y: 28, rotate: -14 }
                }
                whileInView={{ opacity: 1, y: 0, rotate: -7 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.8, delay: 0.28, ease: LUXURY_EASE }}
              >
                <span className="sv-envelope__pin" aria-hidden="true" />
                <img
                  src={polaroidUrl}
                  alt={coupleTitle}
                  className="sv-envelope__polaroid-img"
                />
              </motion.div>

              <motion.button
                type="button"
                onClick={() => setEnvelopeExpanded((prev) => !prev)}
                initial={skipScrollReveal ? false : { y: 54 }}
                whileInView={
                  skipScrollReveal
                    ? undefined
                    : { y: envelopeExpanded ? 0 : 28 }
                }
                animate={
                  skipScrollReveal
                    ? { y: envelopeExpanded ? 0 : 28 }
                    : undefined
                }
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.85, delay: 0.08, ease: LUXURY_EASE }}
                className="sv-envelope__letter"
                aria-expanded={envelopeExpanded}
              >
                <div className="sv-envelope__lace-inner">
                  <p className="sv-envelope__letter-title">You&apos;re Invited</p>
                  <span className="sv-envelope__mini-heart" aria-hidden="true">
                    💌
                  </span>
                  <p className="sv-envelope__letter-copy">
                    Together with our families, we invite you to celebrate the
                    beginning of our forever. Your presence will make our day
                    even more special.
                  </p>
                </div>
              </motion.button>

              <div className="sv-envelope__front" aria-hidden="true">
                <div className="sv-envelope__flap-left" />
                <div className="sv-envelope__flap-right" />
                <div className="sv-envelope__flap-bottom" />
              </div>

              <img
                src="/templates/sunset-vows/pearl-organza-bow.png"
                alt=""
                aria-hidden="true"
                className="sv-envelope__bow"
              />
            </div>
          </section>

          {/* 6. The Wedding Venue — How To Reach + Travel Cards + Embedded Map */}
          <section
            className="sv-section sv-venue"
            aria-label="Wedding venue and travel directions"
          >
            <RevealBlock disabled={skipScrollReveal} y={18}>
              <p className="sv-kicker">The Wedding Venue</p>
              <h2 className="sv-heading">How To Reach</h2>
              <span className="sv-heart-mark" aria-hidden="true">
                ♥
              </span>
            </RevealBlock>

            <RevealBlock disabled={skipScrollReveal} y={22} delay={0.08}>
              <div className="sv-venue__card">
                <div className="sv-venue__name-row">
                  <MapPin
                    className="h-4 w-4 shrink-0 text-[#6d1e2a]"
                    aria-hidden="true"
                  />
                  <h3>{content.venueGuide.mainVenueName}</h3>
                </div>
                <p className="sv-venue__address">{content.venueGuide.address}</p>

                {content.venueGuide.mapsUrl && (
                  <a
                    href={content.venueGuide.mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="sv-venue__dir-btn"
                  >
                    <span>See Directions</span>
                    <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                )}

                <div className="sv-venue__travel-list">
                  <div className="sv-venue__travel-item">
                    <div className="sv-venue__travel-head">
                      <Plane
                        className="h-4 w-4 text-[#8c6737]"
                        aria-hidden="true"
                      />
                      <h4>Fly</h4>
                    </div>
                    <p>
                      {travelNotes[0] ??
                        'Arrive via the nearest domestic & international airport with direct private transfers available.'}
                    </p>
                  </div>

                  <div className="sv-venue__travel-item">
                    <div className="sv-venue__travel-head">
                      <TrainFront
                        className="h-4 w-4 text-[#8c6737]"
                        aria-hidden="true"
                      />
                      <h4>Train</h4>
                    </div>
                    <p>
                      {travelNotes[1] ??
                        'Well-connected railway arrivals with hospitality shuttle assistance at the station.'}
                    </p>
                  </div>

                  <div className="sv-venue__travel-item">
                    <div className="sv-venue__travel-head">
                      <Car
                        className="h-4 w-4 text-[#8c6737]"
                        aria-hidden="true"
                      />
                      <h4>Drive</h4>
                    </div>
                    <p>
                      {travelNotes[2] ??
                        'Complimentary valet parking and lakeside golf-cart drop-off available at the main gate.'}
                    </p>
                  </div>
                </div>
              </div>
            </RevealBlock>

            {googleMapEmbedSrc && (
              <RevealBlock disabled={skipScrollReveal} y={18} delay={0.12}>
                <div className="sv-venue__map-wrap">
                  <iframe
                    title={`Map to ${content.venueGuide.mainVenueName}`}
                    src={googleMapEmbedSrc}
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    className="sv-venue__map-frame"
                  />
                </div>
              </RevealBlock>
            )}

            {content.livestream?.enabled && content.livestream.url && (
              <RevealBlock disabled={skipScrollReveal} y={16} delay={0.14}>
                <div className="sv-livestream">
                  <div className="sv-livestream__head">
                    <Radio
                      className="h-4 w-4 text-[#6d1e2a]"
                      aria-hidden="true"
                    />
                    <span>Watch Ceremony Live</span>
                  </div>
                  {content.livestream.note && <p>{content.livestream.note}</p>}
                  <a
                    href={content.livestream.url}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Join Live Stream
                  </a>
                </div>
              </RevealBlock>
            )}
          </section>

          {/* 7. Pre-Wedding Film & Captured Moments Gallery */}
          {(embedVideoUrl || realGallery.length > 0) && (
            <RevealBlock disabled={skipScrollReveal} y={20}>
              <div className="sv-media-block">
                {embedVideoUrl && (
                  <div className="sv-video-card">
                    <p className="sv-kicker">A Special Glimpse</p>
                    <div className="sv-video-frame">
                      <iframe
                        src={embedVideoUrl}
                        title={`${coupleTitle} wedding film`}
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                        allowFullScreen
                      />
                    </div>
                  </div>
                )}

                <GalleryLightboxSection
                  urls={realGallery}
                  coupleTitle={coupleTitle}
                  activeIndex={lightbox.activeIndex}
                  onSelectIndex={lightbox.onSelectIndex}
                  onClose={lightbox.onClose}
                  onPrev={lightbox.onPrev}
                  onNext={lightbox.onNext}
                />
              </div>
            </RevealBlock>
          )}

          {/* 8. Kindly Respond — Underline Stationery RSVP Card */}
          <section className="sv-section sv-rsvp" aria-label="Wedding RSVP form">
            <BougainvilleaCorner
              position="top-right"
              instant={skipScrollReveal}
            />

            <RevealBlock disabled={skipScrollReveal} y={22}>
              <div className="sv-rsvp__card relative">
                <RsvpConfettiBurst
                  active={rsvp.isSubmitted && rsvp.status === 'attending'}
                  palette={['#6d1e2a', '#d4af37', '#df4b78', '#b88f50']}
                />

                <p className="sv-kicker">Kindly Respond</p>
                <p className="sv-rsvp__subtitle">
                  Your gracious presence would mean the world to us
                </p>
                <span className="sv-heart-mark" aria-hidden="true">
                  ♥
                </span>

                {rsvp.isSubmitted ? (
                  <div className="sv-rsvp__success" role="status">
                    <CheckCircle2
                      className="mx-auto h-9 w-9 text-[#6d1e2a]"
                      aria-hidden="true"
                    />
                    <h3>
                      {rsvp.status === 'attending'
                        ? 'We cannot wait to celebrate with you!'
                        : 'Thank you for letting us know'}
                    </h3>
                    <p>
                      {rsvp.status === 'attending'
                        ? `RSVP confirmed for ${rsvp.guestName}.`
                        : `Your warm wishes mean a lot to us, ${rsvp.guestName}.`}
                    </p>
                    <button
                      type="button"
                      onClick={rsvp.resetSubmission}
                      className="sv-rsvp__reset"
                    >
                      Update Response
                    </button>
                  </div>
                ) : (
                  <form
                    className="sv-rsvp__form"
                    noValidate
                    onSubmit={(e) => {
                      e.preventDefault();
                      rsvp.handleSubmit();
                    }}
                  >
                    <div
                      className="sv-rsvp__radios"
                      role="radiogroup"
                      aria-label="Attendance"
                    >
                      <label className="sv-rsvp__radio">
                        <input
                          type="radio"
                          name="sv-rsvp-status"
                          checked={rsvp.status === 'attending'}
                          onChange={() => rsvp.setStatus('attending')}
                        />
                        <span>Yes, I will be there</span>
                      </label>
                      <label className="sv-rsvp__radio">
                        <input
                          type="radio"
                          name="sv-rsvp-status"
                          checked={rsvp.status === 'declined'}
                          onChange={() => rsvp.setStatus('declined')}
                        />
                        <span>Sorry, I can&apos;t come</span>
                      </label>
                    </div>

                    <div className="sv-rsvp__field">
                      <input
                        type="text"
                        aria-label="Your Name"
                        placeholder="Your Name"
                        value={rsvp.guestName}
                        onChange={(e) => rsvp.setGuestName(e.target.value)}
                        className="sv-rsvp__underline-input"
                      />
                      {rsvp.fieldErrors.guestName && (
                        <span className="sv-rsvp__error" role="alert">
                          {rsvp.fieldErrors.guestName}
                        </span>
                      )}
                    </div>

                    {rsvp.status === 'attending' && (
                      <>
                        <div className="sv-rsvp__counts">
                          <label className="sv-rsvp__select-wrap">
                            <span>Adults</span>
                            <select
                              aria-label="Number of Adults"
                              value={rsvp.adultsCount}
                              onChange={(e) =>
                                rsvp.setAdultsCount(Number(e.target.value))
                              }
                              className="sv-rsvp__underline-select"
                            >
                              {Array.from(
                                { length: 8 },
                                (_, idx) => idx + 1
                              ).map((n) => (
                                <option key={n} value={n}>
                                  {String(n).padStart(2, '0')}
                                </option>
                              ))}
                            </select>
                          </label>

                          <label className="sv-rsvp__select-wrap">
                            <span>Children</span>
                            <select
                              aria-label="Number of Children"
                              value={rsvp.childrenCount}
                              onChange={(e) =>
                                rsvp.setChildrenCount(Number(e.target.value))
                              }
                              className="sv-rsvp__underline-select"
                            >
                              {Array.from({ length: 7 }, (_, idx) => idx).map(
                                (n) => (
                                  <option key={n} value={n}>
                                    {String(n).padStart(2, '0')}
                                  </option>
                                )
                              )}
                            </select>
                          </label>
                        </div>

                        {sortedEvents.length > 0 && (
                          <div className="sv-rsvp__events">
                            <span className="sv-rsvp__events-label">
                              Celebrations Attending
                            </span>
                            <div className="sv-rsvp__event-pills">
                              {sortedEvents.map((evt) => {
                                const checked = rsvp.attendingEventIds.includes(
                                  evt.id
                                );
                                return (
                                  <button
                                    key={evt.id}
                                    type="button"
                                    aria-pressed={checked}
                                    onClick={() => rsvp.toggleEventId(evt.id)}
                                    className={`sv-rsvp__event-pill ${
                                      checked ? 'is-active' : ''
                                    }`}
                                  >
                                    {evt.title}
                                  </button>
                                );
                              })}
                            </div>
                          </div>
                        )}
                      </>
                    )}

                    <div className="sv-rsvp__field">
                      <input
                        type="text"
                        aria-label="Message for the couple"
                        placeholder="Blessings & note for the couple (optional)"
                        value={rsvp.message}
                        onChange={(e) => rsvp.setMessage(e.target.value)}
                        className="sv-rsvp__underline-input"
                      />
                    </div>

                    {rsvp.submitError && (
                      <p className="sv-rsvp__error" role="alert">
                        {rsvp.submitError}
                      </p>
                    )}

                    <button
                      type="submit"
                      disabled={rsvp.isSubmitting}
                      className="sv-rsvp__submit"
                    >
                      {rsvp.isSubmitting ? 'SENDING...' : 'RSVP'}
                    </button>

                    {mode === 'demo' && (
                      <p className="sv-rsvp__demo-note">
                        Demo mode: instant RSVP preview without saving
                        externally.
                      </p>
                    )}
                  </form>
                )}
              </div>
            </RevealBlock>
          </section>

          {/* 9. With Love & Blessings — Our Families */}
          {(() => {
            const clean = (lines?: string[]) =>
              (lines ?? []).map((line) => line.trim()).filter(Boolean);
            const hasCustomFamilies = content.families !== undefined;
            const bestCompliments = hasCustomFamilies
              ? clean(content.families?.bestComplimentsFrom)
              : [content.couple.partner2Parents, content.couple.partner1Parents].filter(Boolean);
            const warmRegards = hasCustomFamilies
              ? clean(content.families?.warmRegards)
              : [
                  `Grandparents, Aunts, Uncles & Loved Ones of the ${p2Surname} & ${p1Surname} Families`,
                ];
            const invitingWithPleasure = hasCustomFamilies
              ? clean(content.families?.invitingWithPleasure)
              : [
                  'All Brothers, Sisters, Cousins & Dear Friends awaiting your presence',
                ];

            if (
              bestCompliments.length === 0 &&
              warmRegards.length === 0 &&
              invitingWithPleasure.length === 0
            ) {
              return null;
            }

            return (
              <section
                className="sv-section sv-families"
                aria-label="Family blessings"
              >
                <RevealBlock disabled={skipScrollReveal} y={18}>
                  <p className="sv-kicker">With Love &amp; Blessings</p>
                  <h2 className="sv-heading">Our Families</h2>
                  <span className="sv-heart-mark" aria-hidden="true">
                    ♥
                  </span>
                </RevealBlock>

                <div className="sv-families__groups">
                  {bestCompliments.length > 0 && (
                    <RevealBlock disabled={skipScrollReveal} y={16} delay={0.05}>
                      <div className="sv-families__group">
                        <h3>Best Compliments From</h3>
                        {bestCompliments.map((line, idx) => (
                          <p key={`compliments-${idx}`}>{line}</p>
                        ))}
                      </div>
                    </RevealBlock>
                  )}

                  {warmRegards.length > 0 && (
                    <RevealBlock disabled={skipScrollReveal} y={16} delay={0.12}>
                      <div className="sv-families__group">
                        <h3>Warm Regards</h3>
                        {warmRegards.map((line, idx) => (
                          <p key={`regards-${idx}`}>{line}</p>
                        ))}
                      </div>
                    </RevealBlock>
                  )}

                  {invitingWithPleasure.length > 0 && (
                    <RevealBlock disabled={skipScrollReveal} y={16} delay={0.18}>
                      <div className="sv-families__group">
                        <h3>Inviting With Great Pleasure</h3>
                        {invitingWithPleasure.map((line, idx) => (
                          <p key={`inviting-${idx}`}>{line}</p>
                        ))}
                      </div>
                    </RevealBlock>
                  )}
                </div>
              </section>
            );
          })()}

          {/* 10. Grand Floral Arch Finale + Watercolor Couple */}
          <section className="sv-finale" aria-label="Closing wedding note">
            <div className="sv-finale__arch">
              <BougainvilleaCorner
                position="top-right"
                instant={skipScrollReveal}
              />
              <BougainvilleaCorner
                position="bottom-left"
                instant={skipScrollReveal}
              />

              <RevealBlock disabled={skipScrollReveal} y={20}>
                <div className="sv-finale__copy">
                  <h2>Looking forward to celebrating with you!</h2>
                  <span className="sv-heart-mark" aria-hidden="true">
                    ♥
                  </span>
                  <p className="sv-finale__save">SAVE THE DATE</p>
                  <p className="sv-finale__date">{heroDate.dayMonthYear}</p>
                </div>
              </RevealBlock>

              <RevealBlock disabled={skipScrollReveal} y={28} delay={0.14}>
                <img
                  src="/templates/sunset-vows/closing-couple.png"
                  alt={`${content.couple.partner2Name} and ${content.couple.partner1Name} illustration`}
                  className="sv-finale__couple-img"
                />
              </RevealBlock>
            </div>

            <div className="sv-finale__footer">
              <ShareFooterSection
                whatsAppHref={share.whatsAppHref}
                copiedLink={share.copiedLink}
                footerText={footerText}
                onCopyLink={share.onCopyLink}
                onDownloadIcs={share.onDownloadIcs}
              />
            </div>
          </section>
        </div>
      </div>
    </TemplateShellChrome>
  );
}
