export type PhotoFrameShape =
  | 'mughal-arch'
  | 'floral-wreath'
  | 'organic-blob'
  | 'marigold-arch'
  | 'polaroid'
  | 'oval-pearl';

export interface PhotoFrameProps {
  src: string;
  alt: string;
  shape: PhotoFrameShape;
  caption?: string;
  className?: string;
}
