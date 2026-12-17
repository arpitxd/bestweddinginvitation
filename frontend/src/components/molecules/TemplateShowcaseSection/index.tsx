'use client';
/* eslint-disable @next/next/no-img-element */

import Link from 'next/link';
import { ArrowRight, ExternalLink } from 'lucide-react';
import { buildDemoPersonalizedUrl } from '@/lib/marketing/landingData';
import type { TemplateShowcaseSectionProps } from './types';

export function TemplateShowcaseSection({
  items,
  guestPreviewName,
}: TemplateShowcaseSectionProps) {
  return (
    <section
      id="templates"
      className="ui-template-showcase"
      aria-label="Template showcase"
    >
      <div className="ui-template-showcase__header">
        <span className="text-xs font-bold uppercase tracking-widest text-[#7d5320]">
          6 Signature Launch Themes
        </span>
        <h2 className="ui-template-showcase__title">
          Explore Live Interactive Demos
        </h2>
        <p className="ui-template-showcase__subtitle">
          Every theme shares our fast, mobile-first invitation engine. Open any
          demo with your custom guest name pre-filled—no account required.
        </p>
      </div>

      <div className="ui-template-showcase__grid">
        {items.map((item) => {
          const demoHref = buildDemoPersonalizedUrl(item.id, guestPreviewName);

          return (
            <article key={item.id} className="ui-template-showcase__card">
              <img
                src={item.heroImage}
                alt={`${item.label} preview`}
                className="ui-template-showcase__media"
                loading="lazy"
              />

              <div className="ui-template-showcase__body">
                <div className="flex flex-col gap-1.5">
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="text-lg font-bold text-[#26141d]">
                      {item.label}
                    </h3>
                    <span className="rounded-full bg-[#f7efe2] px-2.5 py-0.5 text-xs font-semibold text-[#7d5320]">
                      {item.highlightBadge}
                    </span>
                  </div>
                  <p className="text-sm text-[#5d4b53]">{item.tagline}</p>
                  <p className="text-xs font-bold text-[#26141d]">
                    {item.tierLabel} · ₹{item.priceInr.toLocaleString('en-IN')}
                  </p>
                  <p className="text-xs font-medium text-[#7c6c73]">
                    {item.coupleNames} · {item.location}
                  </p>
                </div>

                <div className="flex items-center gap-2 pt-2">
                  <Link
                    href={demoHref}
                    className="inline-flex h-10 flex-1 items-center justify-center gap-1.5 whitespace-nowrap rounded-xl border border-[#dfd6cb] bg-white px-3 text-[13px] font-semibold text-[#26141d] hover:bg-[#faf6f0]"
                  >
                    <span>Live Demo</span>
                    <ExternalLink className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  </Link>

                  <Link
                    href={`/templates?select=${encodeURIComponent(item.id)}`}
                    className="inline-flex h-10 flex-[1.15] items-center justify-center gap-1.5 whitespace-nowrap rounded-xl bg-[#2f1422] px-3 text-[13px] font-semibold text-[#fbf7f0] hover:bg-[#411d30]"
                  >
                    <span>Use Template</span>
                    <ArrowRight className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </article>
          );
        })}
      </div>

      <div className="mt-8 flex justify-center">
        <Link
          href="/templates"
          className="inline-flex h-11 items-center justify-center gap-2 rounded-xl border border-[#2f1422] bg-white px-6 text-sm font-semibold text-[#2f1422] transition hover:bg-[#faf6f0]"
        >
          <span>Browse All Templates</span>
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </Link>
      </div>
    </section>
  );
}
