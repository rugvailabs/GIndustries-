'use client';

import { useState } from 'react';

export default function ProductFeaturesEditor({ initial }: { initial?: string[] }) {
  const [rows, setRows] = useState<string[]>(initial && initial.length > 0 ? initial : []);

  function addRow() {
    setRows((r) => [...r, '']);
  }

  function removeRow(i: number) {
    setRows((r) => r.filter((_, idx) => idx !== i));
  }

  function update(i: number, text: string) {
    setRows((r) => r.map((row, idx) => (idx === i ? text : row)));
  }

  return (
    <div className="admin-field">
      <label>Key features</label>
      <span className="hint">One bullet point per row, e.g. &quot;Adjustable support width — set the supports to suit a compatible crate&quot;.</span>
      {rows.map((row, i) => (
        <div key={i} style={{ display: 'grid', gap: '0.5rem', gridTemplateColumns: '1fr auto', alignItems: 'center' }}>
          <input type="text" name="key_feature" value={row} onChange={(e) => update(i, e.target.value)} placeholder="e.g. Welded steel construction" />
          <button type="button" className="admin-btn admin-btn-sm admin-btn-danger" onClick={() => removeRow(i)}>Remove</button>
        </div>
      ))}
      <button type="button" className="admin-btn admin-btn-sm" onClick={addRow}>+ Add feature</button>
    </div>
  );
}
