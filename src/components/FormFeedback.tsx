import React from 'react';
import { CheckCircle, WarningCircle } from '@phosphor-icons/react';

export function FormAlert({
  status,
  message,
}: {
  status: 'idle' | 'submitting' | 'success' | 'error';
  message: string;
}) {
  if (status === 'idle' || status === 'submitting' || !message) return null;

  if (status === 'success') {
    return (
      <div
        role="status"
        aria-live="polite"
        className="rounded-xl border border-emerald-200 bg-emerald-50 p-4 text-emerald-950 flex items-start gap-3"
      >
        <CheckCircle className="h-5 w-5 text-emerald-700 shrink-0 mt-0.5" weight="fill" aria-hidden="true" />
        <div className="text-sm sm:text-base leading-relaxed">
          <p className="font-semibold">Submission received</p>
          <p className="mt-0.5">{message}</p>
        </div>
      </div>
    );
  }

  return (
    <div
      role="alert"
      aria-live="assertive"
      className="rounded-xl border border-rose-200 bg-rose-50 p-4 text-rose-950 flex items-start gap-3"
    >
      <WarningCircle className="h-5 w-5 text-rose-700 shrink-0 mt-0.5" weight="fill" aria-hidden="true" />
      <div className="text-sm sm:text-base leading-relaxed">
        <p className="font-semibold">Please check the form</p>
        <p className="mt-0.5">{message}</p>
      </div>
    </div>
  );
}

export function FieldError({ error }: { error?: string }) {
  if (!error) return null;
  return (
    <p className="mt-1.5 text-sm font-medium text-rose-700" role="alert">
      {error}
    </p>
  );
}
