export interface GalleryLightboxSectionProps {
  urls: string[];
  coupleTitle: string;
  activeIndex: number | null;
  onSelectIndex: (index: number) => void;
  onClose: () => void;
  onPrev: () => void;
  onNext: () => void;
}
