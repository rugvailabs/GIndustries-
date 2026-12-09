'use client';

import { useState } from 'react';

type SpecRow = { label: string; value: string };

export default function ProductSpecsEditor({ initial }: { initial?: { label: string; value: string }[] }) {
  const [rows, setRows] = useState<SpecRow[]>(initial && initial.length > 0 ? initial : []);

  function addRow() {
    setRows((r) => [...r, { label: '', value: '' }]);
  }

  function removeRow(i: number) {
    setRows((r) => r.filter((_, idx) => idx !== i));
  }

  function update(i: number, patch: Partial<SpecRow>) {
    setRows((r) => r.map((row, idx) => (idx === i ? { ...row, ...patch } : row)));
  }

  return (
    <div className="admin-field">
      <label>Specifications</label>
      <span className="hint">Add any spec rows the client provides, e.g. &quot;Brand → G Industries&quot;, &quot;Trolley weight → 23 kg&quot;. Shown as a table on the product page.</span>
      {rows.map((row, i) => (
        <div key={i} style={{ display: 'grid', gap: '0.5rem', gridTemplateColumns: '1fr 1fr auto', alignItems: 'center' }}>
          <input type="text" name="spec_label" value={row.label} onChange={(e) => update(i, { label: e.target.value })} placeholder="e.g. Brand" />
          <input type="text" name="spec_value" value={row.value} onChange={(e) => update(i, { value: e.target.value })} placeholder="e.g. G Industries" />
          <button type="button" className="admin-btn admin-btn-sm admin-btn-danger" onClick={() => removeRow(i)}>Remove</button>
        </div>
      ))}
      <button type="button" className="admin-btn admin-btn-sm" onClick={addRow}>+ Add specification</button>
    </div>
  );
}
