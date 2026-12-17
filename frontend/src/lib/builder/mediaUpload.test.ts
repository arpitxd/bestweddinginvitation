import { describe, expect, it, vi } from 'vitest';
import {
  buildWorkspaceMediaPath,
  compressInvitationImage,
  IMAGE_COMPRESSION_OPTIONS,
} from '@/lib/builder/mediaUpload';

const mockCompression = vi.fn();

vi.mock('browser-image-compression', () => ({
  default: (...args: unknown[]) => mockCompression(...args),
}));

describe('mediaUpload utilities', () => {
  it('builds workspace-scoped WebP paths matching storage RLS folder prefix', () => {
    const path = buildWorkspaceMediaPath('ws-123', 'inv-456', 'gallery', 'abc');
    expect(path).toBe('ws-123/inv-456/gallery-abc.webp');
  });

  it('compresses uploads to WebP max 1600px and <400KB using browser-image-compression', async () => {
    const input = new File(['raw'], 'photo.png', { type: 'image/png' });
    const compressed = new File(['webp'], 'photo.webp', { type: 'image/webp' });
    mockCompression.mockResolvedValue(compressed);

    const result = await compressInvitationImage(input);

    expect(mockCompression).toHaveBeenCalledWith(input, IMAGE_COMPRESSION_OPTIONS);
    expect(IMAGE_COMPRESSION_OPTIONS.maxSizeMB).toBeLessThan(0.4);
    expect(IMAGE_COMPRESSION_OPTIONS.maxWidthOrHeight).toBe(1600);
    expect(IMAGE_COMPRESSION_OPTIONS.fileType).toBe('image/webp');
    expect(result).toBe(compressed);
  });
});
