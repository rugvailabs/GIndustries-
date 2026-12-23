'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';

/**
 * Wraps a server action form with consistent success/error feedback. Calling
 * the action directly from onSubmit (rather than binding it as the form's
 * native action) lets us catch its thrown errors and show them inline instead
 * of falling through to Next's default error boundary.
 */
export default function AdminActionForm({
  action,
  successMessage,
  resetOnSuccess = false,
  redirectTo,
  compact = false,
  children,
}: {
  action: (formData: FormData) => Promise<void>;
  successMessage: string;
  /** Remounts the form on success, clearing every input — for "add" forms that stay on the page. */
  resetOnSuccess?: boolean;
  /** Path to navigate to after a brief success flash — for dedicated edit pages returning to their list. */
  redirectTo?: string;
  /** Small inline text instead of a full card — for short forms embedded in a table row. */
  compact?: boolean;
  children: React.ReactNode;
}) {
  const router = useRouter();
  const [formKey, setFormKey] = useState(0);
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSubmitting(true);
    setError(null);
    setSuccess(false);
    try {
      const formData = new FormData(e.currentTarget);
      await action(formData);
      setSuccess(true);
      if (resetOnSuccess) setFormKey((k) => k + 1);
      if (redirectTo) setTimeout(() => router.push(redirectTo), 700);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Something went wrong');
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <form key={formKey} onSubmit={handleSubmit}>
      {error && (compact ? <span className="admin-inline-error">{error}</span> : <div className="admin-error">{error}</div>)}
      {success && (
        compact ? (
          <span className="admin-inline-success">{successMessage}</span>
        ) : (
          <div className="admin-card admin-save-toast" style={{ background: '#EAF7ED', borderColor: '#BFE6C8' }}>
            {successMessage}
          </div>
        )
      )}
      <fieldset disabled={submitting} style={{ border: 'none', padding: 0, margin: 0 }}>
        {children}
      </fieldset>
    </form>
  );
}
