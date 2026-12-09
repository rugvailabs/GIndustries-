'use client';

import { useState } from 'react';
import type { MediaItem } from '@/lib/media';

type GalleryRow = { src: string; alt: string };

export default function ProductGalleryEditor({
  initial,
  mediaOptions,
}: {
  initial?: { src: string; alt: string }[];
  mediaOptions: MediaItem[];
}) {
  const [rows, setRows] = useState<GalleryRow[]>(initial ?? []);
  const [uploading, setUploading] = useState(false);

  function addRow(row: GalleryRow) {
    setRows((r) => [...r, row]);
  }

  function removeRow(i: number) {
    setRows((r) => r.filter((_, idx) => idx !== i));
  }

  function update(i: number, patch: Partial<GalleryRow>) {
    setRows((r) => r.map((row, idx) => (idx === i ? { ...row, ...patch } : row)));
  }

  async function handleUpload(e: React.ChangeEvent<HTMLInputElement>) {
    const files = Array.from(e.target.files ?? []);
    if (files.length === 0) return;
    setUploading(true);
    try {
      for (const file of files) {
        const fd = new FormData();
        fd.append('file', file);
        const res = await fetch('/api/admin/media/upload', { method: 'POST', body: fd });
        if (!res.ok) throw new Error('Upload failed');
        const media: MediaItem = await res.json();
        addRow({ src: media.url, alt: media.alt || '' });
      }
    } catch {
      alert('One or more uploads failed');
    } finally {
      setUploading(false);
      e.target.value = '';
    }
  }

  return (
    <div className="admin-field">
      <label>Additional images (gallery)</label>
      <span className="hint">
        Shown alongside the main image above so shoppers can browse multiple photos of this product.
      </span>
      {rows.map((row, i) => (
        <div
          key={i}
          className="admin-list-item"
          style={{ display: 'grid', gap: '0.5rem', gridTemplateColumns: '64px 1fr auto', alignItems: 'center' }}
        >
          <input type="hidden" name="gallery_src" value={row.src} />
          <input type="hidden" name="gallery_alt" value={row.alt} />
          {/* eslint-disable-next-line @next/next/no-img-element -- small admin thumbnail preview of an arbitrary uploaded/picked image URL */}
          <img src={row.src} alt={row.alt} style={{ width: 64, height: 64, objectFit: 'cover', borderRadius: 4 }} />
          <input
            type="text"
            value={row.alt}
            onChange={(e) => update(i, { alt: e.target.value })}
            placeholder="Alt text"
          />
          <button type="button" className="admin-btn admin-btn-sm admin-btn-danger" onClick={() => removeRow(i)}>
            Remove
          </button>
        </div>
      ))}
      <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center', flexWrap: 'wrap' }}>
        <label className="admin-btn admin-btn-sm" style={{ cursor: 'pointer' }}>
          {uploading ? 'Uploading…' : '+ Upload image(s)'}
          <input type="file" accept="image/*" multiple onChange={handleUpload} style={{ display: 'none' }} disabled={uploading} />
        </label>
        {mediaOptions.length > 0 && (
          <select
            defaultValue=""
            onChange={(e) => {
              if (!e.target.value) return;
              const m = mediaOptions.find((item) => String(item.id) === e.target.value);
              if (m) addRow({ src: m.url, alt: m.alt || '' });
              e.target.value = '';
            }}
          >
            <option value="" disabled>+ Add from media library…</option>
            {mediaOptions.map((m) => (
              <option key={m.id} value={m.id}>{m.filename}</option>
            ))}
          </select>
        )}
      </div>
    </div>
  );
}
