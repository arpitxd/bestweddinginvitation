import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  checkSlugAvailability,
  saveBuilderDraft,
} from '@/lib/builder/builderService';
import {
  uploadInvitationMedia,
  type MediaCategory,
} from '@/lib/builder/mediaUpload';
import { isValidSlugFormat, sanitizeSlug } from '@/lib/builder/slug';
import { buildSampleFamiliesLines } from '@/lib/invite/families';
import { createBrowserSupabaseClient } from '@/lib/supabase/client';
import type {
  FamiliesConfig,
  InvitationContent,
  InvitationRecord,
  TemplateId,
  WeddingEventRecord,
  Workspace,
} from '@/types/invitation';

export type BuilderStep = 1 | 2 | 3 | 4 | 5;
export type PreviewDeviceMode = 'mobile' | 'desktop';
export type SaveStatus = 'idle' | 'saving' | 'saved' | 'error';
export type SlugAvailabilityStatus =
  | 'idle'
  | 'checking'
  | 'available'
  | 'taken'
  | 'invalid';

export interface UseInvitationBuilderOptions {
  initialInvitation: InvitationRecord;
  workspace: Workspace;
  initialEvents: WeddingEventRecord[];
}

export function useInvitationBuilder({
  initialInvitation,
  workspace,
  initialEvents,
}: UseInvitationBuilderOptions) {
  const [step, setStep] = useState<BuilderStep>(1);
  const [previewDevice, setPreviewDevice] = useState<PreviewDeviceMode>('mobile');

  const [slug, setSlugState] = useState(initialInvitation.slug);
  const [slugStatus, setSlugStatus] = useState<SlugAvailabilityStatus>('available');
  const [templateId, setTemplateId] = useState<TemplateId>(
    initialInvitation.template_id
  );
  const [invitationStatus, setInvitationStatus] = useState(
    initialInvitation.status
  );
  const [planTier, setPlanTier] = useState(initialInvitation.plan_tier);
  const [isWhitelabel, setIsWhitelabel] = useState(
    initialInvitation.is_whitelabel
  );
  const [content, setContent] = useState<InvitationContent>(
    initialInvitation.content_json
  );
  const [events, setEvents] = useState<WeddingEventRecord[]>(
    [...initialEvents].sort((a, b) => a.sort_order - b.sort_order)
  );

  const [saveStatus, setSaveStatus] = useState<SaveStatus>('idle');
  const [saveError, setSaveError] = useState<string | null>(null);
  const [uploadingTarget, setUploadingTarget] = useState<string | null>(null);
  const [uploadError, setUploadError] = useState<string | null>(null);
  const [copiedPreview, setCopiedPreview] = useState(false);

  const hasMountedRef = useRef(false);
  const autoSaveTimerRef = useRef<number | null>(null);

  const livePreviewInvitation: InvitationRecord = useMemo(
    () => ({
      ...initialInvitation,
      slug,
      template_id: templateId,
      status: invitationStatus,
      plan_tier: planTier,
      is_whitelabel: isWhitelabel,
      content_json: content,
    }),
    [
      content,
      initialInvitation,
      invitationStatus,
      isWhitelabel,
      planTier,
      slug,
      templateId,
    ]
  );

  const persistDraft = useCallback(
    async (nextState: {
      slug: string;
      templateId: TemplateId;
      isWhitelabel: boolean;
      content: InvitationContent;
      events: WeddingEventRecord[];
    }): Promise<boolean> => {
      if (!isValidSlugFormat(nextState.slug)) {
        setSaveStatus('error');
        setSaveError('Fix URL slug format (3-60 lowercase letters/numbers/hyphens) before saving.');
        return false;
      }

      setSaveStatus('saving');
      setSaveError(null);

      try {
        const supabase = createBrowserSupabaseClient();
        const available = await checkSlugAvailability(
          supabase,
          nextState.slug,
          initialInvitation.id
        );
        if (!available) {
          setSlugStatus('taken');
          setSaveStatus('error');
          setSaveError('That invitation slug is already in use.');
          return false;
        }

        setSlugStatus('available');
        await saveBuilderDraft(supabase, {
          invitationId: initialInvitation.id,
          slug: nextState.slug,
          templateId: nextState.templateId,
          isWhitelabel: nextState.isWhitelabel,
          contentJson: nextState.content,
          events: nextState.events,
        });
        setSaveStatus('saved');
        return true;
      } catch (error) {
        setSaveStatus('error');
        setSaveError(
          error instanceof Error ? error.message : 'Unable to save draft.'
        );
        return false;
      }
    },
    [initialInvitation.id]
  );

  // Debounced auto-save whenever builder fields change after initial mount
  useEffect(() => {
    if (!hasMountedRef.current) {
      hasMountedRef.current = true;
      return;
    }

    if (autoSaveTimerRef.current) {
      window.clearTimeout(autoSaveTimerRef.current);
    }

    autoSaveTimerRef.current = window.setTimeout(() => {
      void persistDraft({
        slug,
        templateId,
        isWhitelabel,
        content,
        events,
      });
    }, 1200);

    return () => {
      if (autoSaveTimerRef.current) {
        window.clearTimeout(autoSaveTimerRef.current);
      }
    };
  }, [content, events, isWhitelabel, persistDraft, slug, templateId]);

  const isSlugLocked =
    Boolean(content.slugLocked) || invitationStatus === 'published';

  const handleSlugChange = useCallback(
    (rawValue: string) => {
      if (isSlugLocked) {
        return;
      }

      const cleaned = sanitizeSlug(rawValue);
      setSlugState(cleaned);
      if (!isValidSlugFormat(cleaned)) {
        setSlugStatus('invalid');
        return;
      }

      setSlugStatus('checking');
      const supabase = createBrowserSupabaseClient();
      void checkSlugAvailability(supabase, cleaned, initialInvitation.id)
        .then((available) => {
          setSlugStatus(available ? 'available' : 'taken');
        })
        .catch(() => {
          setSlugStatus('idle');
        });
    },
    [initialInvitation.id, isSlugLocked]
  );

  const saveNow = useCallback(async (): Promise<boolean> => {
    if (autoSaveTimerRef.current) {
      window.clearTimeout(autoSaveTimerRef.current);
    }
    return persistDraft({ slug, templateId, isWhitelabel, content, events });
  }, [content, events, isWhitelabel, persistDraft, slug, templateId]);

  const confirmSlugLock = useCallback(async (): Promise<boolean> => {
    if (autoSaveTimerRef.current) {
      window.clearTimeout(autoSaveTimerRef.current);
    }
    const nextContent: InvitationContent = {
      ...content,
      slugLocked: true,
    };
    setContent(nextContent);
    return persistDraft({
      slug,
      templateId,
      isWhitelabel,
      content: nextContent,
      events,
    });
  }, [content, events, isWhitelabel, persistDraft, slug, templateId]);

  const applyInvitationStatus = useCallback(
    (updated: Pick<InvitationRecord, 'status' | 'plan_tier'>) => {
      setInvitationStatus(updated.status);
      setPlanTier(updated.plan_tier);
    },
    []
  );

  const updateCoupleField = useCallback(
    <K extends keyof InvitationContent['couple']>(
      field: K,
      value: InvitationContent['couple'][K]
    ) => {
      setContent((prev) => ({
        ...prev,
        couple: { ...prev.couple, [field]: value },
      }));
    },
    []
  );

  const updatePrimaryDateIso = useCallback((value: string) => {
    setContent((prev) => ({ ...prev, primaryDateIso: value }));
  }, []);

  const updateStoryField = useCallback(
    <K extends keyof InvitationContent['story']>(
      field: K,
      value: InvitationContent['story'][K]
    ) => {
      setContent((prev) => ({
        ...prev,
        story: { ...prev.story, [field]: value },
      }));
    },
    []
  );

  const updateVenueField = useCallback(
    <K extends keyof InvitationContent['venueGuide']>(
      field: K,
      value: InvitationContent['venueGuide'][K]
    ) => {
      setContent((prev) => ({
        ...prev,
        venueGuide: { ...prev.venueGuide, [field]: value },
      }));
    },
    []
  );

  const updateMusicField = useCallback(
    <K extends keyof InvitationContent['music']>(
      field: K,
      value: InvitationContent['music'][K]
    ) => {
      setContent((prev) => ({
        ...prev,
        music: { ...prev.music, [field]: value },
      }));
    },
    []
  );

  const updateLivestream = useCallback(
    (patch: Partial<NonNullable<InvitationContent['livestream']>>) => {
      setContent((prev) => ({
        ...prev,
        livestream: {
          enabled: prev.livestream?.enabled ?? false,
          url: prev.livestream?.url ?? '',
          note: prev.livestream?.note ?? '',
          ...patch,
        },
      }));
    },
    []
  );

  const updateCustomFooterText = useCallback((text: string) => {
    setContent((prev) => ({
      ...prev,
      branding: {
        ...prev.branding,
        customFooterText: text,
      },
    }));
  }, []);

  const updateFamiliesField = useCallback(
    <K extends keyof FamiliesConfig>(field: K, lines: FamiliesConfig[K]) => {
      setContent((prev) => ({
        ...prev,
        families: {
          ...prev.families,
          [field]: lines,
        },
      }));
    },
    []
  );

  const prefillSampleFamilies = useCallback(() => {
    setContent((prev) => ({
      ...prev,
      families: {
        ...prev.families,
        enabled: true,
        ...buildSampleFamiliesLines(prev.couple),
      },
    }));
  }, []);

  const addEvent = useCallback(() => {
    setEvents((prev) => [
      ...prev,
      {
        id: `temp-${Date.now()}`,
        invitation_id: initialInvitation.id,
        title: 'New Celebration Event',
        subtitle: '',
        description: '',
        start_time: content.primaryDateIso,
        venue_name: content.venueGuide.mainVenueName || 'Venue Name',
        venue_address: '',
        maps_url: '',
        sort_order: prev.length + 1,
      },
    ]);
  }, [content.primaryDateIso, content.venueGuide.mainVenueName, initialInvitation.id]);

  const updateEvent = useCallback(
    (eventId: string, patch: Partial<WeddingEventRecord>) => {
      setEvents((prev) =>
        prev.map((evt) => (evt.id === eventId ? { ...evt, ...patch } : evt))
      );
    },
    []
  );

  const removeEvent = useCallback((eventId: string) => {
    setEvents((prev) =>
      prev
        .filter((evt) => evt.id !== eventId)
        .map((evt, idx) => ({ ...evt, sort_order: idx + 1 }))
    );
  }, []);

  const moveEvent = useCallback((eventId: string, direction: 'up' | 'down') => {
    setEvents((prev) => {
      const idx = prev.findIndex((e) => e.id === eventId);
      if (idx < 0) return prev;
      const targetIdx = direction === 'up' ? idx - 1 : idx + 1;
      if (targetIdx < 0 || targetIdx >= prev.length) return prev;
      const next = [...prev];
      const [item] = next.splice(idx, 1);
      next.splice(targetIdx, 0, item);
      return next.map((evt, i) => ({ ...evt, sort_order: i + 1 }));
    });
  }, []);

  const uploadSinglePhoto = useCallback(
    async (category: Exclude<MediaCategory, 'gallery'>, file: File) => {
      setUploadError(null);
      setUploadingTarget(category);
      try {
        const supabase = createBrowserSupabaseClient();
        const url = await uploadInvitationMedia(supabase, {
          workspaceId: workspace.id,
          invitationId: initialInvitation.id,
          category,
          file,
        });

        if (category === 'hero') updateCoupleField('heroPhotoUrl', url);
        if (category === 'partner1') updateCoupleField('partner1PhotoUrl', url);
        if (category === 'partner2') updateCoupleField('partner2PhotoUrl', url);
      } catch (error) {
        setUploadError(
          error instanceof Error ? error.message : 'Photo upload failed.'
        );
      } finally {
        setUploadingTarget(null);
      }
    },
    [initialInvitation.id, updateCoupleField, workspace.id]
  );

  const uploadGalleryPhotos = useCallback(
    async (files: FileList | File[]) => {
      const list = Array.from(files);
      const remainingSlots = Math.max(0, 10 - content.galleryUrls.length);
      if (remainingSlots === 0) {
        setUploadError('Gallery supports up to 10 photos.');
        return;
      }

      setUploadError(null);
      setUploadingTarget('gallery');
      try {
        const supabase = createBrowserSupabaseClient();
        const uploadedUrls: string[] = [];
        for (const file of list.slice(0, remainingSlots)) {
          const url = await uploadInvitationMedia(supabase, {
            workspaceId: workspace.id,
            invitationId: initialInvitation.id,
            category: 'gallery',
            file,
          });
          uploadedUrls.push(url);
        }

        setContent((prev) => ({
          ...prev,
          galleryUrls: [...prev.galleryUrls, ...uploadedUrls].slice(0, 10),
        }));
      } catch (error) {
        setUploadError(
          error instanceof Error ? error.message : 'Gallery upload failed.'
        );
      } finally {
        setUploadingTarget(null);
      }
    },
    [content.galleryUrls.length, initialInvitation.id, workspace.id]
  );

  const removeGalleryPhoto = useCallback((index: number) => {
    setContent((prev) => ({
      ...prev,
      galleryUrls: prev.galleryUrls.filter((_, idx) => idx !== index),
    }));
  }, []);

  const copyPreviewLink = useCallback(async () => {
    const previewUrl =
      typeof window !== 'undefined'
        ? `${window.location.origin}/preview/${initialInvitation.id}`
        : `/preview/${initialInvitation.id}`;

    try {
      await navigator.clipboard.writeText(previewUrl);
      setCopiedPreview(true);
      window.setTimeout(() => setCopiedPreview(false), 2000);
    } catch {
      // Ignore clipboard failure
    }
  }, [initialInvitation.id]);

  return {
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
    workspace,
    livePreviewInvitation,
    setStep,
    setPreviewDevice,
    setTemplateId,
    setIsWhitelabel,
    handleSlugChange,
    saveNow,
    confirmSlugLock,
    applyInvitationStatus,
    updateCoupleField,
    updatePrimaryDateIso,
    updateStoryField,
    updateVenueField,
    updateMusicField,
    updateLivestream,
    updateCustomFooterText,
    updateFamiliesField,
    prefillSampleFamilies,
    addEvent,
    updateEvent,
    removeEvent,
    moveEvent,
    uploadSinglePhoto,
    uploadGalleryPhotos,
    removeGalleryPhoto,
    copyPreviewLink,
  };
}
