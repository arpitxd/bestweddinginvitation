'use client';
/* eslint-disable @next/next/no-img-element */

import Link from 'next/link';
import { ArrowRight, ExternalLink, Sparkles } from 'lucide-react';
import { Button } from '@/components/atoms/Button';
import {
  getCategoryLabel,
  getFeatureLabel,
} from '@/lib/templates/catalogFilter';
import type { TemplateCatalogCardProps } from './types';

export function TemplateCatalogCard({
  template,
  workspaceCreditsBalance = 0,
  isCreating = false,
  isDisabled = false,
  onUseTemplate,
}: TemplateCatalogCardProps) {
  const showCreditOption =
    workspaceCreditsBalance >= template.creditsRequired;

  return (
    <article className="ui-catalog-card">
      <div
        className="ui-catalog-card__preview"
        style={{
          background: `radial-gradient(circle at 50% 0%, ${template.accentHex}30, ${template.backgroundHex} 78%)`,
        }}
      >
        {/* Editorial Mobile Phone Mockup Frame */}
        <div
          className="ui-catalog-card__device"
          style={{
            backgroundColor: template.surfaceHex,
            color: template.textHex,
            borderColor: `${template.accentHex}66`,
          }}
        >
          <div className="ui-catalog-card__notch" aria-hidden="true">
            <span />
          </div>

          <div className="ui-catalog-card__screen">
            <img
              src={template.previewImageUrl}
              alt={`${template.label} template preview`}
              className="ui-catalog-card__img"
              loading="lazy"
            />
            <div
              className="ui-catalog-card__screen-overlay"
              style={{
                background: `linear-gradient(180deg, transparent 20%, ${template.backgroundHex}eb 100%)`,
              }}
            />
            <div className="ui-catalog-card__screen-caption" aria-hidden="true">
              <span
                className="ui-catalog-card__screen-kicker"
                style={{ color: template.accentHex }}
              >
                {template.tierLabel} Edition
              </span>
              <span className="ui-catalog-card__screen-title">
                You Are Invited
              </span>
            </div>
          </div>
        </div>

        {/* Palette Swatch Dots */}
        <div className="ui-catalog-card__swatches" aria-hidden="true">
          <span style={{ backgroundColor: template.backgroundHex }} />
          <span style={{ backgroundColor: template.accentHex }} />
          <span style={{ backgroundColor: template.surfaceHex }} />
        </div>

        <div className="ui-catalog-card__badges">
          <span className="ui-catalog-card__pill ui-catalog-card__pill--highlight">
            {template.isNew ? 'New · ' : ''}
            {template.highlightBadge}
          </span>
          <span className="ui-catalog-card__pill ui-catalog-card__pill--tone">
            {template.isDark ? 'Dark' : 'Light'} · {template.tierLabel}
          </span>
        </div>

        <span className="ui-catalog-card__hover-tag" aria-hidden="true">
          <Sparkles className="h-3 w-3" />
          <span>Interactive ?to= Preview</span>
        </span>
      </div>

      <div className="ui-catalog-card__body">
        <div className="flex flex-col gap-2">
          <div className="flex items-start justify-between gap-2">
            <div>
              <p className="text-[11px] font-bold uppercase tracking-wider text-[#7d5320]">
                {getCategoryLabel(template.category)}
              </p>
              <h3 className="ui-catalog-card__title">{template.label}</h3>
            </div>

            <div className="ui-catalog-card__price-wrap">
              <p className="ui-catalog-card__price">
                ₹{template.priceInr.toLocaleString('en-IN')}
              </p>
              {showCreditOption && (
                <p className="ui-catalog-card__credit-note">
                  or {template.creditsRequired} Credit
                </p>
              )}
            </div>
          </div>

          <p className="ui-catalog-card__tagline">{template.tagline}</p>

          <div className="ui-catalog-card__features">
            {template.features.slice(0, 3).map((feat) => (
              <span key={feat} className="ui-catalog-card__feature-chip">
                {getFeatureLabel(feat)}
              </span>
            ))}
          </div>
        </div>

        <div className="ui-catalog-card__actions flex items-center gap-2">
          <Link
            href={`/demo/${template.id}?to=Rahul%20Sharma`}
            target="_blank"
            rel="noopener noreferrer"
            className="ui-button ui-button--outline ui-button--sm ui-catalog-card__demo-btn h-10! flex-1 gap-1.5! px-3! text-[13px]! whitespace-nowrap no-underline"
          >
            <span>Live Demo</span>
            <ExternalLink className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
          </Link>

          <Button
            size="sm"
            className="ui-catalog-card__use-btn h-10! flex-[1.15] gap-1.5! px-3! text-[13px]! whitespace-nowrap"
            isLoading={isCreating}
            disabled={isDisabled}
            rightIcon={<ArrowRight className="h-3.5 w-3.5 shrink-0" />}
            onClick={() => onUseTemplate(template.id)}
          >
            Use Template
          </Button>
        </div>
      </div>
    </article>
  );
}
