'use client';
/* eslint-disable @next/next/no-img-element */

import { useState } from 'react';
import Link from 'next/link';
import {
  ArrowLeft,
  ArrowRight,
  ArrowDown,
  ArrowUp,
  Check,
  Copy,
  ExternalLink,
  Lock,
  Plus,
  Rocket,
  Save,
  Trash2,
  Upload,
  X,
} from 'lucide-react';
import { AlertBanner } from '@/components/atoms/AlertBanner';
import { Button } from '@/components/atoms/Button';
import { Input } from '@/components/atoms/Input';
import { BuilderPreviewPane } from '@/components/molecules/BuilderPreviewPane';
import { BuilderStepNav } from '@/components/molecules/BuilderStepNav';
import { getAllTemplates, getTemplateEntry } from '@/templates/registry';
import { resolveFamiliesContent } from '@/lib/invite/families';
import type { BuilderStep } from '@/hooks/useInvitationBuilder';
import type { MusicTrackId } from '@/types/invitation';
import type { BuilderWorkspaceProps } from './types';

const NEXT_STEP_LABELS: Record<BuilderStep, string> = {
  1: 'Couple & Photos',
  2: 'Events',
  3: 'Story & Gallery',
  4: 'Venue & Audio',
  5: 'Link & Branding',
};

function toDateTimeLocalValue(iso: string): string {
  if (!iso) return '';
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return '';
  const pad = (n: number) => String(n).padStart(2, '0');
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}T${pad(
    d.getHours()
  )}:${pad(d.getMinutes())}`;
}

export function BuilderWorkspace({
  invitation,
  workspace,
  step,
  previewDevice,
  slug,
  slugStatus,
  templateId,
  isWhitelabel,
  content,
  events,
  saveStatus,
  saveError,
  uploadingTarget,
  uploadError,
  copiedPreview,
  publishNotice,
  onSelectStep,
  onChangeDevice,
  onSelectTemplate,
  onSlugChange,
  onSaveNow,
  onConfirmSlugLock,
  onCopyPreviewLink,
  onPublishClick,
  onUnpublishClick,
  onUpdateCouple,
  onUpdatePrimaryDate,
  onUpdateStory,
  onUpdateVenue,
  onUpdateMusic,
  onUpdateLivestream,
  onToggleWhitelabel,
  onUpdateCustomFooterText,
  onUpdateFamilies,
  onPrefillFamilies,
  onAddEvent,
  onUpdateEvent,
  onRemoveEvent,
  onMoveEvent,
  onUploadSinglePhoto,
  onUploadGalleryPhotos,
  onRemoveGalleryPhoto,
}: BuilderWorkspaceProps) {
  const presets = getAllTemplates().map((entry) => entry.meta);
  const activeTemplate = getTemplateEntry(templateId).meta;
  const [isTemplateModalOpen, setIsTemplateModalOpen] = useState(false);
  const [slugLockModalIntent, setSlugLockModalIntent] = useState<
    'lock' | 'publish' | null
  >(null);

  const isFamiliesEnabled = content.families?.enabled !== false;
  const familiesResolved = resolveFamiliesContent({
    families: content.families,
    couple: content.couple,
  });
  const isFamiliesUsingDefaults = Boolean(familiesResolved?.isUsingDefaults);

  const isSlugLocked =
    Boolean(content.slugLocked) || invitation.status === 'published';

  const slugHelper = isSlugLocked
    ? `Your invitation URL (/i/${slug}) is locked and cannot be changed.`
    : slugStatus === 'checking'
      ? 'Checking slug availability...'
      : slugStatus === 'available'
        ? `Public link: /i/${slug} · Choose carefully—once confirmed, the URL slug cannot be changed later.`
        : 'Choose carefully—once confirmed, the URL slug cannot be changed later.';

  const slugError = isSlugLocked
    ? null
    : slugStatus === 'taken'
      ? 'This URL slug is already taken.'
      : slugStatus === 'invalid'
        ? 'Use 3-60 lowercase letters, numbers, or hyphens.'
        : null;

  const handleNavigateStep = (targetStep: BuilderStep, shouldSave = false) => {
    if (shouldSave) {
      onSaveNow();
    }
    onSelectStep(targetStep);
  };

  const handleRequestSlugLock = (intent: 'lock' | 'publish') => {
    if (isSlugLocked) {
      if (intent === 'publish') {
        onPublishClick();
      }
      return;
    }

    if (
      slugStatus === 'taken' ||
      slugStatus === 'invalid' ||
      !slug.trim()
    ) {
      if (step !== 5) {
        onSelectStep(5);
      }
      onSaveNow();
      return;
    }

    setSlugLockModalIntent(intent);
  };

  return (
    <div className="ui-builder">
      <header className="ui-builder__topbar">
        <div className="ui-builder__topbar-left">
          <Link href="/dashboard" className="ui-builder__back-link">
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>Dashboard</span>
          </Link>
          <span className="text-xs text-[#8b7b82]">|</span>
          <span className="text-sm font-semibold text-[#524048]">
            {workspace.name}
          </span>
          <span className="ui-builder__save-status" role="status">
            {saveStatus === 'saving'
              ? 'Saving...'
              : saveStatus === 'saved'
                ? 'All changes saved'
                : saveStatus === 'error'
                  ? 'Save issue'
                  : 'Draft ready'}
          </span>
        </div>

        <div className="ui-builder__topbar-right">
          <Button
            variant="outline"
            size="sm"
            isLoading={saveStatus === 'saving'}
            leftIcon={<Save className="h-4 w-4" />}
            onClick={onSaveNow}
          >
            Save
          </Button>

          <Button
            variant="outline"
            size="sm"
            leftIcon={
              copiedPreview ? (
                <Check className="h-4 w-4" />
              ) : (
                <Copy className="h-4 w-4" />
              )
            }
            onClick={onCopyPreviewLink}
          >
            {copiedPreview ? 'Copied' : 'Copy Preview Link'}
          </Button>

          <Link
            href={`/preview/${invitation.id}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-9 items-center gap-1.5 rounded-xl border border-[#dfd6cb] bg-white px-3.5 text-sm font-semibold text-[#26141d] hover:bg-[#faf6f0]"
          >
            <span>Open Preview</span>
            <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>

          {invitation.status === 'published' ? (
            <>
              <Link
                href={`/i/${slug}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-9 items-center gap-1.5 rounded-xl bg-[#166534] px-3.5 text-sm font-semibold text-white hover:bg-[#14532d]"
              >
                <span>Live Invite</span>
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
              {onUnpublishClick && (
                <Button
                  variant="outline"
                  size="sm"
                  onClick={onUnpublishClick}
                >
                  Unpublish
                </Button>
              )}
            </>
          ) : (
            <Button
              variant="primary"
              size="sm"
              leftIcon={<Rocket className="h-4 w-4" />}
              onClick={() => handleRequestSlugLock('publish')}
            >
              Publish
            </Button>
          )}
        </div>
      </header>

      <div className="ui-builder__split">
        <section className="ui-builder__editor" aria-label="Invitation wizard">
          {saveError && <AlertBanner tone="error" message={saveError} />}
          {uploadError && <AlertBanner tone="error" message={uploadError} />}
          {publishNotice && <AlertBanner tone="info" message={publishNotice} />}

          <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[#eadfd1] bg-white px-4 py-2.5">
            <div className="flex items-center gap-2.5">
              <span
                className="h-4 w-4 shrink-0 rounded-full border border-[#dfd6cb]"
                style={{ backgroundColor: activeTemplate.backgroundHex }}
                aria-hidden="true"
              />
              <span className="text-xs font-semibold uppercase tracking-wider text-[#7d5320]">
                Theme
              </span>
              <span className="text-sm font-bold text-[#26141d]">
                {`${activeTemplate.label} · ₹${activeTemplate.priceInr.toLocaleString('en-IN')}`}
              </span>
            </div>

            <Button
              variant="outline"
              size="sm"
              onClick={() => setIsTemplateModalOpen(true)}
            >
              Change
            </Button>
          </div>

          <BuilderStepNav
            activeStep={step}
            onSelectStep={(nextStep) => handleNavigateStep(nextStep)}
          />

          {step === 1 && (
            <div className="ui-builder__panel">
              <h2 className="ui-builder__panel-title">
                1. Couple, Parents &amp; Photos
              </h2>

              <Input
                id="primary-date"
                type="datetime-local"
                label="Primary Wedding Date & Time (Countdown)"
                value={toDateTimeLocalValue(content.primaryDateIso)}
                onChange={(e) => {
                  const next = e.target.value
                    ? new Date(e.target.value).toISOString()
                    : content.primaryDateIso;
                  onUpdatePrimaryDate(next);
                }}
              />

              <div className="grid gap-4 sm:grid-cols-2">
                <Input
                  id="partner2-name"
                  label="Bride Name"
                  value={content.couple.partner2Name}
                  onChange={(e) => onUpdateCouple('partner2Name', e.target.value)}
                />
                <Input
                  id="partner1-name"
                  label="Groom Name"
                  value={content.couple.partner1Name}
                  onChange={(e) => onUpdateCouple('partner1Name', e.target.value)}
                />
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <Input
                  id="partner2-parents"
                  label="Bride's Parents"
                  value={content.couple.partner2Parents}
                  onChange={(e) =>
                    onUpdateCouple('partner2Parents', e.target.value)
                  }
                />
                <Input
                  id="partner1-parents"
                  label="Groom's Parents"
                  value={content.couple.partner1Parents}
                  onChange={(e) =>
                    onUpdateCouple('partner1Parents', e.target.value)
                  }
                />
              </div>

              <Input
                id="couple-hashtag"
                label="Wedding Hashtag"
                value={content.couple.hashtag ?? ''}
                placeholder="#AaravKiMeera"
                onChange={(e) => onUpdateCouple('hashtag', e.target.value)}
              />

              <div className="grid gap-3 sm:grid-cols-3">
                {(
                  [
                    ['hero', 'Hero Cover Photo'],
                    ['partner2', 'Bride Photo'],
                    ['partner1', 'Groom Photo'],
                  ] as const
                ).map(([category, label]) => (
                  <label
                    key={category}
                    className="flex cursor-pointer flex-col items-center justify-center gap-1.5 rounded-xl border border-dashed border-[#c8b9a7] bg-[#fcfaf6] p-3 text-center text-xs font-semibold text-[#4a3a41] hover:border-[#9a6b2f]"
                  >
                    <Upload className="h-4 w-4" aria-hidden="true" />
                    <span>
                      {uploadingTarget === category
                        ? 'Compressing...'
                        : label}
                    </span>
                    <input
                      type="file"
                      accept="image/*"
                      className="sr-only"
                      disabled={uploadingTarget !== null}
                      onChange={(e) => {
                        const file = e.target.files?.[0];
                        if (file) onUploadSinglePhoto(category, file);
                      }}
                    />
                  </label>
                ))}
              </div>

              <div className="mt-2 flex flex-col gap-3 rounded-xl border border-[#e6ddd1] bg-[#fcfaf6] p-4">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <h3 className="text-sm font-bold text-[#26141d]">
                      Our Families &amp; Blessings
                    </h3>
                    <p className="text-xs text-[#6b5a62]">
                      Family credits shown in the &ldquo;Our Families&rdquo; section. Add one name per line.
                    </p>
                  </div>

                  <label className="flex cursor-pointer items-center gap-2 text-xs font-semibold text-[#36272e]">
                    <input
                      type="checkbox"
                      checked={isFamiliesEnabled}
                      onChange={(e) =>
                        onUpdateFamilies?.('enabled', e.target.checked)
                      }
                    />
                    <span>Show Our Families Section on Invitation</span>
                  </label>
                </div>

                {isFamiliesEnabled && isFamiliesUsingDefaults && (
                  <div className="flex flex-wrap items-center justify-between gap-2 rounded-lg border border-dashed border-[#dccbb5] bg-white px-3 py-2.5">
                    <p className="text-xs text-[#6b5a62]">
                      Currently showing default family blessings from parent details. Add custom names below to personalize&mdash;or pre-fill sample names.
                    </p>
                    {onPrefillFamilies && (
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={onPrefillFamilies}
                      >
                        Pre-fill Sample Names
                      </Button>
                    )}
                  </div>
                )}

                {isFamiliesEnabled && (
                <>
                <div className="flex flex-col gap-1">
                  <label
                    htmlFor="families-compliments"
                    className="text-sm font-medium text-[#36272e]"
                  >
                    Best Compliments From
                  </label>
                  <textarea
                    id="families-compliments"
                    rows={3}
                    className="ui-builder__textarea"
                    placeholder="Mr. Rajesh Kapoor - Mrs. Kavita Kapoor&#10;(Parents & Grandparents)"
                    value={(content.families?.bestComplimentsFrom ?? []).join('\n')}
                    onChange={(e) =>
                      onUpdateFamilies?.(
                        'bestComplimentsFrom',
                        e.target.value.split('\n')
                      )
                    }
                  />
                </div>

                <div className="flex flex-col gap-1">
                  <label
                    htmlFor="families-regards"
                    className="text-sm font-medium text-[#36272e]"
                  >
                    Warm Regards
                  </label>
                  <textarea
                    id="families-regards"
                    rows={3}
                    className="ui-builder__textarea"
                    placeholder="Mr. Sanjay Deshmukh - Mrs. Anjali Deshmukh"
                    value={(content.families?.warmRegards ?? []).join('\n')}
                    onChange={(e) =>
                      onUpdateFamilies?.(
                        'warmRegards',
                        e.target.value.split('\n')
                      )
                    }
                  />
                </div>

                <div className="flex flex-col gap-1">
                  <label
                    htmlFor="families-inviting"
                    className="text-sm font-medium text-[#36272e]"
                  >
                    Inviting With Great Pleasure
                  </label>
                  <textarea
                    id="families-inviting"
                    rows={3}
                    className="ui-builder__textarea"
                    placeholder="All Brothers, Sisters, Cousins & Dear Friends"
                    value={(content.families?.invitingWithPleasure ?? []).join('\n')}
                    onChange={(e) =>
                      onUpdateFamilies?.(
                        'invitingWithPleasure',
                        e.target.value.split('\n')
                      )
                    }
                  />
                </div>
                </>
                )}
              </div>
            </div>
          )}

          {step === 2 && (
            <div className="ui-builder__panel">
              <div className="flex items-center justify-between gap-2">
                <h2 className="ui-builder__panel-title">
                  2. Wedding Events ({events.length})
                </h2>
                <Button
                  size="sm"
                  leftIcon={<Plus className="h-4 w-4" />}
                  onClick={onAddEvent}
                >
                  Add Event
                </Button>
              </div>

              {events.map((evt, idx) => (
                <div key={evt.id} className="ui-builder__event-card">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-bold uppercase tracking-wider text-[#7d5320]">
                      Event {idx + 1}
                    </span>
                    <div className="flex items-center gap-1">
                      <button
                        type="button"
                        aria-label={`Move ${evt.title} up`}
                        disabled={idx === 0}
                        onClick={() => onMoveEvent(evt.id, 'up')}
                        className="rounded-lg border border-[#dfd6cb] bg-white p-1.5 disabled:opacity-40"
                      >
                        <ArrowUp className="h-3.5 w-3.5" />
                      </button>
                      <button
                        type="button"
                        aria-label={`Move ${evt.title} down`}
                        disabled={idx === events.length - 1}
                        onClick={() => onMoveEvent(evt.id, 'down')}
                        className="rounded-lg border border-[#dfd6cb] bg-white p-1.5 disabled:opacity-40"
                      >
                        <ArrowDown className="h-3.5 w-3.5" />
                      </button>
                      <button
                        type="button"
                        aria-label={`Delete ${evt.title}`}
                        onClick={() => onRemoveEvent(evt.id)}
                        className="rounded-lg border border-[#fecdca] bg-white p-1.5 text-[#b42318]"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </div>

                  <div className="grid gap-3 sm:grid-cols-2">
                    <Input
                      id={`evt-title-${evt.id}`}
                      label="Event Title"
                      value={evt.title}
                      onChange={(e) =>
                        onUpdateEvent(evt.id, { title: e.target.value })
                      }
                    />
                    <Input
                      id={`evt-subtitle-${evt.id}`}
                      label="Subtitle"
                      value={evt.subtitle ?? ''}
                      onChange={(e) =>
                        onUpdateEvent(evt.id, { subtitle: e.target.value })
                      }
                    />
                  </div>

                  <div className="grid gap-3 sm:grid-cols-2">
                    <Input
                      id={`evt-time-${evt.id}`}
                      type="datetime-local"
                      label="Start Date & Time"
                      value={toDateTimeLocalValue(evt.start_time)}
                      onChange={(e) => {
                        if (!e.target.value) return;
                        onUpdateEvent(evt.id, {
                          start_time: new Date(e.target.value).toISOString(),
                        });
                      }}
                    />
                    <Input
                      id={`evt-venue-${evt.id}`}
                      label="Venue Name"
                      value={evt.venue_name}
                      onChange={(e) =>
                        onUpdateEvent(evt.id, { venue_name: e.target.value })
                      }
                    />
                  </div>

                  <div className="grid gap-3 sm:grid-cols-2">
                    <Input
                      id={`evt-address-${evt.id}`}
                      label="Venue Address"
                      value={evt.venue_address ?? ''}
                      onChange={(e) =>
                        onUpdateEvent(evt.id, { venue_address: e.target.value })
                      }
                    />
                    <Input
                      id={`evt-maps-${evt.id}`}
                      label="Google Maps URL"
                      value={evt.maps_url ?? ''}
                      onChange={(e) =>
                        onUpdateEvent(evt.id, { maps_url: e.target.value })
                      }
                    />
                  </div>

                  <div className="flex flex-col gap-1">
                    <label
                      htmlFor={`evt-desc-${evt.id}`}
                      className="text-sm font-medium text-[#36272e]"
                    >
                      Description
                    </label>
                    <textarea
                      id={`evt-desc-${evt.id}`}
                      rows={2}
                      className="ui-builder__textarea"
                      value={evt.description ?? ''}
                      onChange={(e) =>
                        onUpdateEvent(evt.id, { description: e.target.value })
                      }
                    />
                  </div>
                </div>
              ))}
            </div>
          )}

          {step === 3 && (
            <div className="ui-builder__panel">
              <h2 className="ui-builder__panel-title">
                3. Story, Video &amp; 10-Photo Gallery
              </h2>

              <Input
                id="story-headline"
                label="Story Headline"
                value={content.story.headline}
                onChange={(e) => onUpdateStory('headline', e.target.value)}
              />

              <div className="flex flex-col gap-1">
                <label
                  htmlFor="story-message"
                  className="text-sm font-medium text-[#36272e]"
                >
                  Story Message
                </label>
                <textarea
                  id="story-message"
                  rows={4}
                  className="ui-builder__textarea"
                  value={content.story.message}
                  onChange={(e) => onUpdateStory('message', e.target.value)}
                />
              </div>

              <Input
                id="story-youtube"
                label="YouTube or Vimeo Story URL (Optional)"
                value={content.story.youtubeUrl ?? ''}
                placeholder="https://www.youtube.com/watch?v=..."
                onChange={(e) => onUpdateStory('youtubeUrl', e.target.value)}
              />

              <div className="flex flex-col gap-3">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-semibold text-[#36272e]">
                    Photo Gallery ({content.galleryUrls.length} / 10)
                  </span>

                  <label className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl bg-[#2f1422] px-3.5 py-2 text-xs font-semibold text-[#fbf7f0]">
                    <Upload className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>
                      {uploadingTarget === 'gallery'
                        ? 'Compressing WebP...'
                        : 'Upload Photos'}
                    </span>
                    <input
                      type="file"
                      accept="image/*"
                      multiple
                      className="sr-only"
                      disabled={
                        uploadingTarget !== null ||
                        content.galleryUrls.length >= 10
                      }
                      onChange={(e) => {
                        if (e.target.files?.length) {
                          onUploadGalleryPhotos(e.target.files);
                        }
                      }}
                    />
                  </label>
                </div>

                <div className="ui-builder__gallery-grid">
                  {content.galleryUrls.map((url, idx) => (
                    <div key={`${url}-${idx}`} className="ui-builder__gallery-item">
                      <img
                        src={url}
                        alt={`Gallery item ${idx + 1}`}
                        className="h-full w-full object-cover"
                      />
                      <button
                        type="button"
                        aria-label={`Remove gallery photo ${idx + 1}`}
                        onClick={() => onRemoveGalleryPhoto(idx)}
                        className="ui-builder__gallery-remove"
                      >
                        <X className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {step === 4 && (
            <div className="ui-builder__panel">
              <h2 className="ui-builder__panel-title">
                4. Venue Guide, Music &amp; Livestream
              </h2>

              <Input
                id="main-venue"
                label="Main Venue Name"
                value={content.venueGuide.mainVenueName}
                onChange={(e) => onUpdateVenue('mainVenueName', e.target.value)}
              />

              <Input
                id="main-address"
                label="Main Venue Address"
                value={content.venueGuide.address}
                onChange={(e) => onUpdateVenue('address', e.target.value)}
              />

              <Input
                id="main-maps"
                label="Main Venue Google Maps URL"
                value={content.venueGuide.mapsUrl}
                onChange={(e) => onUpdateVenue('mapsUrl', e.target.value)}
              />

              <div className="flex flex-col gap-1">
                <label
                  htmlFor="travel-notes"
                  className="text-sm font-medium text-[#36272e]"
                >
                  Travel &amp; Dress Code Notes (one per line)
                </label>
                <textarea
                  id="travel-notes"
                  rows={4}
                  className="ui-builder__textarea"
                  value={content.venueGuide.travelNotes.join('\n')}
                  onChange={(e) =>
                    onUpdateVenue(
                      'travelNotes',
                      e.target.value
                        .split('\n')
                        .map((line) => line.trim())
                        .filter(Boolean)
                    )
                  }
                />
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div className="flex flex-col gap-1.5">
                  <label
                    htmlFor="music-track"
                    className="text-sm font-medium text-[#36272e]"
                  >
                    Celebration Music Track
                  </label>
                  <select
                    id="music-track"
                    className="ui-builder__select"
                    value={content.music.trackId}
                    onChange={(e) => {
                      const trackId = e.target.value as MusicTrackId;
                      onUpdateMusic('trackId', trackId);
                      onUpdateMusic('enabled', trackId !== 'none');
                    }}
                  >
                    <option value="sunset-vows">Sunset Vows (Mangal Rang)</option>
                    <option value="shehnai-royal">Shehnai Royal</option>
                    <option value="acoustic-love">Acoustic Love</option>
                    <option value="flute-serene">Flute Serene</option>
                    <option value="none">No Music</option>
                  </select>
                </div>

                <label className="flex items-center gap-2.5 self-end pb-2 text-sm font-medium text-[#36272e]">
                  <input
                    type="checkbox"
                    checked={Boolean(content.livestream?.enabled)}
                    onChange={(e) =>
                      onUpdateLivestream({ enabled: e.target.checked })
                    }
                  />
                  <span>Enable Ceremony Livestream Section</span>
                </label>
              </div>

              {content.livestream?.enabled && (
                <div className="grid gap-3 sm:grid-cols-2">
                  <Input
                    id="livestream-url"
                    label="Livestream URL"
                    value={content.livestream.url ?? ''}
                    onChange={(e) =>
                      onUpdateLivestream({ url: e.target.value })
                    }
                  />
                  <Input
                    id="livestream-note"
                    label="Livestream Note"
                    value={content.livestream.note ?? ''}
                    onChange={(e) =>
                      onUpdateLivestream({ note: e.target.value })
                    }
                  />
                </div>
              )}
            </div>
          )}

          {step === 5 && (
            <div className="ui-builder__panel">
              <h2 className="ui-builder__panel-title">5. Link &amp; Branding</h2>

              <div className="flex flex-col gap-3 rounded-xl border border-[#e6ddd1] bg-[#fcfaf6] p-4">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-semibold uppercase tracking-wider text-[#7d5320]">
                    Invitation Link
                  </span>
                  {isSlugLocked && (
                    <span className="inline-flex items-center gap-1 rounded-full border border-[#dfd6cb] bg-[#f7f4f0] px-2.5 py-0.5 text-xs font-semibold text-[#524048]">
                      <Lock className="h-3 w-3" aria-hidden="true" />
                      <span>Locked</span>
                    </span>
                  )}
                </div>

                <Input
                  id="builder-slug"
                  label="Custom Invitation URL Slug"
                  value={slug}
                  disabled={isSlugLocked}
                  readOnly={isSlugLocked}
                  leftIcon={
                    isSlugLocked ? (
                      <Lock className="h-4 w-4" aria-hidden="true" />
                    ) : undefined
                  }
                  error={slugError}
                  helperText={slugHelper}
                  onChange={(e) => onSlugChange(e.target.value)}
                />

                {!isSlugLocked && (
                  <div className="flex items-center justify-end">
                    <Button
                      variant="outline"
                      size="sm"
                      leftIcon={<Lock className="h-3.5 w-3.5" />}
                      onClick={() => handleRequestSlugLock('lock')}
                    >
                      Confirm &amp; Lock URL Slug
                    </Button>
                  </div>
                )}
              </div>

              {workspace.type === 'agency' || isWhitelabel ? (
                <div className="flex flex-col gap-3 rounded-xl border border-[#e6ddd1] bg-[#fcfaf6] p-4">
                  <label className="flex items-center gap-2 text-sm font-semibold text-[#26141d]">
                    <input
                      type="checkbox"
                      checked={isWhitelabel}
                      onChange={(e) => onToggleWhitelabel(e.target.checked)}
                    />
                    <span>Enable White-Label Agency Footer</span>
                  </label>

                  {isWhitelabel && (
                    <Input
                      id="custom-footer"
                      label="Custom Footer Text"
                      placeholder={
                        workspace.agency_brand_name
                          ? `Curated by ${workspace.agency_brand_name}`
                          : 'Curated by Your Agency'
                      }
                      value={content.branding?.customFooterText ?? ''}
                      onChange={(e) => onUpdateCustomFooterText(e.target.value)}
                    />
                  )}
                </div>
              ) : (
                <p className="text-xs text-[#6b5a62]">
                  Agency white-label custom footers are available when creating
                  invitations inside an Agency workspace.
                </p>
              )}
            </div>
          )}

          <div className="ui-builder__step-footer">
            <div>
              {step > 1 && (
                <Button
                  variant="outline"
                  size="md"
                  leftIcon={<ArrowLeft className="h-4 w-4" />}
                  onClick={() => onSelectStep((step - 1) as BuilderStep)}
                >
                  Back
                </Button>
              )}
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              {step < 5 ? (
                <Button
                  variant="primary"
                  size="md"
                  rightIcon={<ArrowRight className="h-4 w-4" />}
                  onClick={() =>
                    handleNavigateStep((step + 1) as BuilderStep, true)
                  }
                >
                  {`Save & Continue to ${NEXT_STEP_LABELS[(step + 1) as BuilderStep]}`}
                </Button>
              ) : (
                <>
                  <Button
                    variant="outline"
                    size="md"
                    isLoading={saveStatus === 'saving'}
                    leftIcon={<Save className="h-4 w-4" />}
                    onClick={onSaveNow}
                  >
                    Save Draft
                  </Button>
                  {invitation.status !== 'published' && (
                    <Button
                      variant="primary"
                      size="md"
                      leftIcon={<Rocket className="h-4 w-4" />}
                      onClick={() => handleRequestSlugLock('publish')}
                    >
                      Publish Invitation
                    </Button>
                  )}
                </>
              )}
            </div>
          </div>
        </section>

        <BuilderPreviewPane
          invitation={invitation}
          events={events}
          previewDevice={previewDevice}
          onChangeDevice={onChangeDevice}
        />
      </div>

      {isTemplateModalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#1b0914]/60 p-4 backdrop-blur-xs"
          role="dialog"
          aria-modal="true"
          aria-labelledby="switch-template-dialog-title"
        >
          <div className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-[#eadfd1] bg-white p-6 shadow-2xl">
            <div className="flex items-start justify-between gap-4">
              <div>
                <h3
                  id="switch-template-dialog-title"
                  className="text-lg font-bold text-[#26141d]"
                >
                  Switch Template
                </h3>
                <p className="text-sm text-[#6b5a62]">
                  Your couple details, events, and photos stay intact when
                  switching themes.
                </p>
              </div>
              <button
                type="button"
                aria-label="Close template switcher"
                onClick={() => setIsTemplateModalOpen(false)}
                className="rounded-lg border border-[#dfd6cb] bg-white p-1.5 text-[#524048] hover:bg-[#faf6f0]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="mt-5 grid gap-3 sm:grid-cols-2 md:grid-cols-3">
              {presets.map((preset) => {
                const active = templateId === preset.id;
                return (
                  <button
                    key={preset.id}
                    type="button"
                    aria-pressed={active}
                    onClick={() => {
                      onSelectTemplate(preset.id);
                      setIsTemplateModalOpen(false);
                    }}
                    className={`rounded-xl border p-3 text-left transition ${
                      active
                        ? 'border-[#2f1422] bg-[#faf6f0] ring-2 ring-[#2f1422]/20'
                        : 'border-[#dfd6cb] bg-white hover:border-[#c8b9a7]'
                    }`}
                  >
                    <div
                      className="mb-2 h-8 rounded-lg"
                      style={{ backgroundColor: preset.backgroundHex }}
                    />
                    <div className="flex items-center justify-between gap-1">
                      <p className="text-sm font-bold text-[#26141d]">
                        {preset.label}
                      </p>
                      <span className="text-xs font-bold text-[#7d5320]">
                        ₹{preset.priceInr.toLocaleString('en-IN')}
                      </span>
                    </div>
                    <p className="text-xs text-[#6b5a62]">
                      {preset.tierLabel} · {preset.tagline}
                    </p>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {slugLockModalIntent !== null && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#1b0914]/60 p-4 backdrop-blur-xs"
          role="dialog"
          aria-modal="true"
          aria-labelledby="slug-lock-dialog-title"
        >
          <div className="w-full max-w-md rounded-2xl border border-[#eadfd1] bg-white p-6 shadow-2xl">
            <div className="flex items-start gap-3">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#faf6f0] text-[#7d5320]">
                <Lock className="h-5 w-5" aria-hidden="true" />
              </div>
              <div className="flex flex-col gap-2">
                <h3
                  id="slug-lock-dialog-title"
                  className="text-lg font-bold text-[#26141d]"
                >
                  Confirm Your Invitation URL Slug
                </h3>
                <p className="text-sm leading-relaxed text-[#524048]">
                  Your invitation link will be permanently set to{' '}
                  <strong className="font-semibold text-[#26141d]">
                    /i/{slug}
                  </strong>
                  . Once confirmed, the URL slug cannot be changed later.
                </p>
              </div>
            </div>

            <div className="mt-6 flex flex-wrap items-center justify-end gap-2.5">
              <Button
                variant="outline"
                size="sm"
                onClick={() => {
                  setSlugLockModalIntent(null);
                  if (step !== 5) {
                    onSelectStep(5);
                  }
                }}
              >
                Edit Slug
              </Button>
              <Button
                variant="primary"
                size="sm"
                onClick={() => {
                  const intent = slugLockModalIntent;
                  setSlugLockModalIntent(null);
                  if (onConfirmSlugLock) {
                    onConfirmSlugLock();
                  } else {
                    onSaveNow();
                  }
                  if (intent === 'publish') {
                    onPublishClick();
                  }
                }}
              >
                Confirm &amp; Continue
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
