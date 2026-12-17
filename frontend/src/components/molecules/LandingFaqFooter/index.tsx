'use client';

import Link from 'next/link';
import { ChevronDown } from 'lucide-react';
import { BrandLogo } from '@/components/atoms/BrandLogo';
import type { LandingFaqFooterProps } from './types';

export function LandingFaqFooter({
  faqs,
  openFaqIndex,
  isAuthenticated = false,
  onToggleFaq,
}: LandingFaqFooterProps) {
  return (
    <>
      <section className="ui-landing-faq" aria-label="Frequently asked questions">
        <div className="text-center">
          <span className="text-xs font-bold uppercase tracking-widest text-[#7d5320]">
            Questions &amp; Answers
          </span>
          <h2
            className="mt-1 text-2xl font-bold text-[#26141d] sm:text-3xl"
            style={{ fontFamily: 'Georgia, serif' }}
          >
            Frequently Asked Questions
          </h2>
        </div>

        <div className="ui-landing-faq__list">
          {faqs.map((faq, idx) => {
            const isOpen = openFaqIndex === idx;
            return (
              <div key={faq.question} className="ui-landing-faq__item">
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => onToggleFaq(idx)}
                  className="ui-landing-faq__trigger"
                >
                  <span>{faq.question}</span>
                  <ChevronDown
                    className={`h-4 w-4 shrink-0 transition-transform ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                    aria-hidden="true"
                  />
                </button>
                {isOpen && (
                  <p className="ui-landing-faq__answer">{faq.answer}</p>
                )}
              </div>
            );
          })}
        </div>
      </section>

      <footer className="ui-landing-footer">
        <div className="ui-landing-footer__inner">
          <BrandLogo variant="dark" size="sm" />

          <div className="flex flex-wrap gap-5">
            <Link href="/demo/royal-heritage" className="hover:text-[#26141d]">
              Royal Heritage Demo
            </Link>
            <Link href="/demo/ivory-minimalist" className="hover:text-[#26141d]">
              Ivory Minimalist Demo
            </Link>
            <Link href="/demo/temple-lotus" className="hover:text-[#26141d]">
              Temple Lotus Demo
            </Link>
            {isAuthenticated ? (
              <Link href="/dashboard" className="hover:text-[#26141d]">
                My Dashboard
              </Link>
            ) : (
              <Link href="/login" className="hover:text-[#26141d]">
                Sign In
              </Link>
            )}
          </div>
        </div>
      </footer>
    </>
  );
}
