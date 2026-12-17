'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowRight, Play, Sparkles } from 'lucide-react';
import { Input } from '@/components/atoms/Input';
import { getAllTemplates, getTemplateEntry } from '@/templates/registry';
import { sanitizeGuestName } from '@/lib/invite/formatters';
import type { LandingHeroProps } from './types';

export function LandingHero({
  guestPreviewName,
  activeDemoTemplate,
  activeDemoHref,
  onGuestPreviewNameChange,
  onSelectDemoTemplate,
}: LandingHeroProps) {
  const preset = getTemplateEntry(activeDemoTemplate).meta;
  const displayGuest = sanitizeGuestName(guestPreviewName) ?? 'Your Guest';
  const presets = getAllTemplates().map((entry) => entry.meta);

  return (
    <section className="ui-landing-hero" aria-label="Hero">
      <motion.div
        className="flex flex-col items-start gap-5"
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3 }}
      >
        <span className="ui-landing-hero__badge">
          <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
          <span>For Couples &amp; Wedding Planners</span>
        </span>

        <h1 className="ui-landing-hero__title">
          Create &amp; Launch Your Interactive Wedding Website in 5 Minutes
        </h1>

        <p className="ui-landing-hero__subtitle">
          Replace static PDFs and expensive design agencies with luxury
          mobile-first wedding invitations featuring working{' '}
          <code>?to=</code> guest greetings, celebration music, 10-photo WebP
          galleries, Google Maps schedules, and real-time RSVP tracking.
        </p>

        <div className="flex flex-wrap gap-3 pt-1">
          <Link
            href="/dashboard"
            className="inline-flex h-12 items-center justify-center gap-2 rounded-xl bg-[#2f1422] px-6 text-sm font-semibold text-[#fbf7f0] shadow-md transition hover:bg-[#411d30]"
          >
            <span>Build Free Preview</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>

          <Link
            href="/templates"
            className="inline-flex h-12 items-center justify-center gap-2 rounded-xl border border-[#dfd6cb] bg-white px-5 text-sm font-semibold text-[#26141d] transition hover:bg-[#faf6f0]"
          >
            <span>Browse Templates</span>
          </Link>

          <Link
            href={activeDemoHref}
            className="inline-flex h-12 items-center justify-center gap-2 rounded-xl border border-[#dfd6cb] bg-white px-6 text-sm font-semibold text-[#26141d] transition hover:bg-[#faf6f0]"
          >
            <Play className="h-4 w-4" aria-hidden="true" />
            <span>Try Live Demo</span>
          </Link>
        </div>
      </motion.div>

      <motion.div
        className="ui-landing-hero__phone"
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35 }}
      >
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="text-xs font-bold uppercase tracking-wider text-[#7d5320]">
            Interactive ?to= Preview
          </span>
          <div className="flex gap-1.5" role="group" aria-label="Mini preview theme">
            {presets.map((p) => (
              <button
                key={p.id}
                type="button"
                aria-label={`Preview ${p.label} theme`}
                aria-pressed={activeDemoTemplate === p.id}
                onClick={() => onSelectDemoTemplate(p.id)}
                className={`h-6 w-6 rounded-full border transition ${
                  activeDemoTemplate === p.id
                    ? 'scale-110 ring-2 ring-[#2f1422]'
                    : 'opacity-75'
                }`}
                style={{
                  backgroundColor: p.backgroundHex,
                  borderColor: p.accentHex,
                }}
              />
            ))}
          </div>
        </div>

        <Input
          id="hero-guest-preview"
          label="Test ?to= Guest Personalization"
          placeholder="Type any guest name..."
          value={guestPreviewName}
          onChange={(e) => onGuestPreviewNameChange(e.target.value)}
        />

        <div
          className="ui-landing-hero__screen"
          style={{
            backgroundColor: preset.backgroundHex,
            color: preset.textHex,
            border: `1px solid ${preset.accentHex}55`,
          }}
        >
          <span
            className="inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold"
            style={{
              backgroundColor: `${preset.accentHex}22`,
              color: preset.accentHex,
              border: `1px solid ${preset.accentHex}66`,
            }}
          >
            <Sparkles className="h-3 w-3" aria-hidden="true" />
            <span>Warmly inviting {displayGuest}</span>
          </span>

          <p
            className="text-xl font-semibold"
            style={{ fontFamily: 'Georgia, serif' }}
          >
            {activeDemoTemplate === 'ivory-minimalist'
              ? 'Kabir & Ananya'
              : activeDemoTemplate === 'temple-lotus'
                ? 'Karthik & Divya'
                : activeDemoTemplate === 'sunset-vows'
                  ? 'Rohan & Tara'
                  : activeDemoTemplate === 'coastal-breeze'
                    ? 'Noah & Chloe'
                    : activeDemoTemplate === 'nikah-emerald'
                      ? 'Zayd & Amina'
                      : 'Aarav & Meera'}
          </p>

          <p className="text-xs opacity-80">{preset.label} · Live Interactive Demo</p>

          <Link
            href={activeDemoHref}
            className="mt-1 inline-flex h-9 items-center gap-1.5 rounded-full px-4 text-xs font-bold transition hover:brightness-105"
            style={{
              backgroundColor: preset.accentHex,
              color: preset.isDark ? preset.backgroundHex : '#ffffff',
            }}
          >
            <span>Open Demo as {displayGuest}</span>
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
        </div>
      </motion.div>
    </section>
  );
}
