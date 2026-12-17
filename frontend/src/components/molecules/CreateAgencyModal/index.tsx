'use client';

import { useState, type FormEvent } from 'react';
import { X } from 'lucide-react';
import { Button } from '@/components/atoms/Button';
import { Input } from '@/components/atoms/Input';
import type { CreateAgencyModalProps } from './types';

export function CreateAgencyModal({
  isOpen,
  isSubmitting,
  onClose,
  onSubmit,
}: CreateAgencyModalProps) {
  const [name, setName] = useState('');
  const [agencyBrandName, setAgencyBrandName] = useState('');
  const [error, setError] = useState<string | null>(null);

  if (!isOpen) {
    return null;
  }

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!name.trim()) {
      setError('Please enter a workspace name.');
      return;
    }
    setError(null);
    onSubmit({ name: name.trim(), agencyBrandName: agencyBrandName.trim() });
  };

  return (
    <div
      className="ui-modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-label="Create Planner Workspace"
    >
      <div className="ui-modal-card">
        <div className="ui-modal-card__header">
          <h2 className="ui-modal-card__title">Create Planner Workspace</h2>
          <button
            type="button"
            aria-label="Close modal"
            onClick={onClose}
            className="ui-modal-card__close"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="flex flex-col gap-4" noValidate>
          <Input
            id="agency-ws-name"
            label="Workspace Name"
            placeholder="e.g. Atelier Vows Studio"
            value={name}
            error={error}
            onChange={(e) => {
              setName(e.target.value);
              setError(null);
            }}
          />

          <Input
            id="agency-brand-name"
            label="Agency Brand Name (Optional)"
            placeholder="e.g. Atelier Vows & Co."
            helperText="Used for white-label footers on client invitations."
            value={agencyBrandName}
            onChange={(e) => setAgencyBrandName(e.target.value)}
          />

          <div className="flex justify-end gap-2 pt-2">
            <Button variant="ghost" onClick={onClose} disabled={isSubmitting}>
              Cancel
            </Button>
            <Button type="submit" isLoading={isSubmitting}>
              Create Workspace
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
}
