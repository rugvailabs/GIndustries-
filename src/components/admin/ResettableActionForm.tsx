'use client';

import { useState } from 'react';

/**
 * Wraps a server action form so a successful submit fully remounts the form —
 * clearing every native input (including file inputs) and resetting any child
 * editor components' own state, since bumping `key` forces React to recreate
 * the whole subtree instead of diffing it.
 */
export default function ResettableActionForm({
  action,
  children,
}: {
  action: (formData: FormData) => Promise<void>;
  children: React.ReactNode;
}) {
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
      setFormKey((k) => k + 1);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Something went wrong');
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <form key={formKey} onSubmit={handleSubmit}>
      {error && <div className="admin-error">{error}</div>}
      {success && (
        <div className="admin-card admin-save-toast" style={{ background: '#EAF7ED', borderColor: '#BFE6C8' }}>
          Added — the form below has been cleared for the next product.
        </div>
      )}
      <fieldset disabled={submitting} style={{ border: 'none', padding: 0, margin: 0 }}>
        {children}
      </fieldset>
    </form>
  );
}
