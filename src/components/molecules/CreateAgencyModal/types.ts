export interface CreateAgencyModalProps {
  isOpen: boolean;
  isSubmitting: boolean;
  onClose: () => void;
  onSubmit: (input: { name: string; agencyBrandName: string }) => void;
}
