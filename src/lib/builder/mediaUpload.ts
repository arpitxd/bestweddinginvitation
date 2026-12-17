import imageCompression from 'browser-image-compression';
import type { SupabaseClient } from '@supabase/supabase-js';

export const INVITATION_MEDIA_BUCKET = 'invitation-media';

export const IMAGE_COMPRESSION_OPTIONS = {
  maxSizeMB: 0.38, // < 400KB target per MVP_SPEC
  maxWidthOrHeight: 1600,
  useWebWorker: true,
  fileType: 'image/webp',
} as const;

export type MediaCategory = 'hero' | 'partner1' | 'partner2' | 'gallery';

export function buildWorkspaceMediaPath(
  workspaceId: string,
  invitationId: string,
  category: MediaCategory,
  uniqueId: string = `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`
): string {
  return `${workspaceId}/${invitationId}/${category}-${uniqueId}.webp`;
}

/**
 * Compresses an uploaded image file in the browser to WebP (max 1600px, <400KB).
 */
export async function compressInvitationImage(file: File): Promise<File> {
  const compressed = await imageCompression(file, {
    ...IMAGE_COMPRESSION_OPTIONS,
  });

  if (compressed instanceof File) {
    return compressed;
  }

  return new File([compressed], `${file.name.replace(/\.[^.]+$/, '')}.webp`, {
    type: 'image/webp',
  });
}

/**
 * Compresses and uploads an image to Supabase Storage under `{workspace_id}/{invitation_id}/...`.
 */
export async function uploadInvitationMedia(
  supabase: SupabaseClient,
  input: {
    workspaceId: string;
    invitationId: string;
    category: MediaCategory;
    file: File;
  }
): Promise<string> {
  const compressedFile = await compressInvitationImage(input.file);
  const path = buildWorkspaceMediaPath(
    input.workspaceId,
    input.invitationId,
    input.category
  );

  const { error: uploadError } = await supabase.storage
    .from(INVITATION_MEDIA_BUCKET)
    .upload(path, compressedFile, {
      contentType: 'image/webp',
      upsert: true,
    });

  if (uploadError) {
    throw new Error(`Upload failed: ${uploadError.message}`);
  }

  const { data } = supabase.storage
    .from(INVITATION_MEDIA_BUCKET)
    .getPublicUrl(path);

  return data.publicUrl;
}
