export interface MagicLinkFormProps {
  email: string;
  emailError?: string | null;
  isSubmitting?: boolean;
  disabled?: boolean;
  onEmailChange: (value: string) => void;
  onSubmit: () => void;
}
