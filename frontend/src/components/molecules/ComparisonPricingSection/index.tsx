'use client';

import Link from 'next/link';
import { Briefcase, Check } from 'lucide-react';
import { BRAND } from '@/lib/brand';
import type { PricingAudienceFilter } from '@/hooks/useLandingPage';
import type { ComparisonPricingSectionProps } from './types';

export function ComparisonPricingSection({
  steps,
  plannerBenefits,
  comparisonRows,
  pricingPlans,
  pricingAudience,
  onSelectPricingAudience,
}: ComparisonPricingSectionProps) {
  const visiblePlans =
    pricingAudience === 'all'
      ? pricingPlans
      : pricingPlans.filter((plan) => plan.audience === pricingAudience);

  const audienceTabs: Array<{ id: PricingAudienceFilter; label: string }> = [
    { id: 'all', label: 'All Plans' },
    { id: 'couples', label: 'For Couples' },
    { id: 'planners', label: 'For Wedding Planners' },
  ];

  return (
    <div className="ui-landing-sections">
      <section id="how-it-works" aria-label="How it works">
        <div className="ui-landing-sections__heading-wrap">
          <span className="text-xs font-bold uppercase tracking-widest text-[#7d5320]">
            Self-Serve Flow
          </span>
          <h2 className="ui-landing-sections__heading">
            From Blank Draft to Live Wedding Site in 3 Steps
          </h2>
        </div>

        <div className="ui-landing-sections__steps-grid">
          {steps.map((step) => (
            <article key={step.stepNumber} className="ui-landing-sections__step-card">
              <span className="text-xs font-bold tracking-widest text-[#9a6b2f]">
                STEP {step.stepNumber}
              </span>
              <h3 className="text-lg font-bold text-[#26141d]">{step.title}</h3>
              <p className="text-sm leading-relaxed text-[#5d4b53]">
                {step.description}
              </p>
            </article>
          ))}
        </div>
      </section>

      <section
        id="planners"
        className="ui-landing-sections__planners"
        aria-label="For Wedding Planners and Studios"
      >
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="max-w-xl">
            <span className="mb-2 inline-flex items-center gap-1.5 rounded-full border border-[#d4af37]/40 bg-[#d4af37]/15 px-3 py-1 text-xs font-bold uppercase tracking-wider text-[#f3d17c]">
              <Briefcase className="h-3.5 w-3.5" aria-hidden="true" />
              <span>B2B Agency Suite</span>
            </span>
            <h2
              className="text-2xl font-bold sm:text-3xl"
              style={{ fontFamily: 'Georgia, serif' }}
            >
              Built for Wedding Planners &amp; Design Studios
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-[#f8efe2]/80">
              Deliver interactive, white-labeled wedding websites for every
              client in minutes—and keep healthy margins with bulk publish
              credits.
            </p>
          </div>

          <Link
            href="/dashboard"
            className="inline-flex h-11 items-center rounded-xl bg-[#d4af37] px-5 text-sm font-bold text-[#1b0914] transition hover:brightness-105"
          >
            Open Agency Workspace
          </Link>
        </div>

        <div className="ui-landing-sections__planner-grid">
          {plannerBenefits.map((benefit) => (
            <div key={benefit.title} className="ui-landing-sections__planner-item">
              <h3 className="text-sm font-bold text-[#f3d17c]">
                {benefit.title}
              </h3>
              <p className="mt-1.5 text-xs leading-relaxed text-[#f8efe2]/80">
                {benefit.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      <section aria-label="Feature comparison">
        <div className="ui-landing-sections__heading-wrap">
          <span className="text-xs font-bold uppercase tracking-widest text-[#7d5320]">
            Why {BRAND.name}
          </span>
          <h2 className="ui-landing-sections__heading">
            How We Compare to Traditional Invites
          </h2>
        </div>

        <div className="ui-landing-sections__table-wrap">
          <table className="ui-landing-sections__table">
            <thead>
              <tr>
                <th>Feature</th>
                <th>Printed Cards</th>
                <th>Video / PDF Invites</th>
                <th>Manual WhatsApp Services</th>
                <th>{BRAND.name}</th>
              </tr>
            </thead>
            <tbody>
              {comparisonRows.map((row) => (
                <tr key={row.feature}>
                  <td className="font-semibold text-[#26141d]">{row.feature}</td>
                  <td className="text-[#6b5a62]">{row.printed}</td>
                  <td className="text-[#6b5a62]">{row.videoPdf}</td>
                  <td className="text-[#6b5a62]">{row.manualWhatsapp}</td>
                  <td>{row.bestWeddingInvitation}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section id="pricing" aria-label="Pricing">
        <div className="ui-landing-sections__heading-wrap">
          <span className="text-xs font-bold uppercase tracking-widest text-[#7d5320]">
            Simple Transparent Pricing
          </span>
          <h2 className="ui-landing-sections__heading">
            Build Free. Pay Only When You Publish.
          </h2>

          <div
            className="mt-2 inline-flex flex-wrap justify-center gap-1.5 rounded-full border border-[#dfd6cb] bg-white p-1"
            role="group"
            aria-label="Pricing audience filter"
          >
            {audienceTabs.map((tab) => {
              const active = pricingAudience === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  aria-pressed={active}
                  onClick={() => onSelectPricingAudience(tab.id)}
                  className={`rounded-full px-4 py-1.5 text-xs font-semibold transition ${
                    active
                      ? 'bg-[#2f1422] text-[#fbf7f0]'
                      : 'text-[#524048] hover:bg-[#faf6f0]'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="ui-landing-sections__pricing-grid">
          {visiblePlans.map((plan) => (
            <article
              key={plan.id}
              className={`ui-landing-sections__price-card ${
                plan.highlighted
                  ? 'ui-landing-sections__price-card--featured'
                  : ''
              }`}
            >
              <div className="flex flex-col gap-4">
                <div className="flex items-center justify-between gap-2">
                  <h3 className="text-xl font-bold text-[#26141d]">
                    {plan.name}
                  </h3>
                  {plan.badge && (
                    <span className="rounded-full bg-[#2f1422] px-3 py-0.5 text-xs font-bold text-[#fbf7f0]">
                      {plan.badge}
                    </span>
                  )}
                </div>

                <div>
                  <span className="text-3xl font-bold text-[#26141d]">
                    {plan.priceInr}
                  </span>
                  <span className="ml-2 text-xs text-[#6b5a62]">
                    {plan.cadence}
                  </span>
                </div>

                <ul className="flex flex-col gap-2.5 text-sm text-[#493840]">
                  {plan.features.map((feat) => (
                    <li key={feat} className="flex items-start gap-2">
                      <Check
                        className="mt-0.5 h-4 w-4 shrink-0 text-[#7d5320]"
                        aria-hidden="true"
                      />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <Link
                href={plan.ctaHref}
                className={`inline-flex h-11 items-center justify-center rounded-xl text-sm font-semibold transition ${
                  plan.highlighted
                    ? 'bg-[#2f1422] text-[#fbf7f0] hover:bg-[#411d30]'
                    : 'border border-[#dfd6cb] bg-[#faf7f2] text-[#26141d] hover:bg-[#f3ece2]'
                }`}
              >
                {plan.ctaLabel}
              </Link>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
