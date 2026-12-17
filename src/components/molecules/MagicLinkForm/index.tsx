'use client';

import type { FormEvent } from 'react';
import { Mail, ArrowRight } from 'lucide-react';
import { Button } from '@/components/atoms/Button';
import { Input } from '@/components/atoms/Input';
import type { MagicLinkFormProps } from './types';

export function MagicLinkForm({
  email,
  emailError,
  isSubmitting = false,
  disabled = false,
  onEmailChange,
  onSubmit,
}: MagicLinkFormProps) {
  const handleFormSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    onSubmit();
  };

  return (
    <form onSubmit={handleFormSubmit} noValidate className="ui-magic-link-form">
      <Input
        id="magic-link-email"
        type="email"
        label="Email address"
        placeholder="priya@example.com"
        autoComplete="email"
        value={email}
        error={emailError}
        disabled={disabled || isSubmitting}
        leftIcon={<Mail className="h-4 w-4" />}
        onChange={(event) => onEmailChange(event.target.value)}
      />

      <Button
        type="submit"
        variant="primary"
        size="lg"
        fullWidth
        isLoading={isSubmitting}
        disabled={disabled}
        rightIcon={<ArrowRight className="h-4 w-4" />}
      >
        Send Magic Link
      </Button>
    </form>
  );
}
