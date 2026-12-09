'use client';

import { useState } from 'react';

type OptionRow = { name: string; values: string };

export default function ProductOptionsEditor({
  initial,
}: {
  initial?: { name: string; values: string[] }[];
}) {
  const [rows, setRows] = useState<OptionRow[]>(
    initial && initial.length > 0 ? initial.map((o) => ({ name: o.name, values: o.values.join(', ') })) : [],
  );

  function addRow() {
    setRows((r) => [...r, { name: '', values: '' }]);
  }

  function removeRow(i: number) {
    setRows((r) => r.filter((_, idx) => idx !== i));
  }

  function update(i: number, patch: Partial<OptionRow>) {
    setRows((r) => r.map((row, idx) => (idx === i ? { ...row, ...patch } : row)));
  }

  return (
    <div className="admin-field">
      <label>Options (color, size, model, etc.)</label>
      <span className="hint">
        Add a group for each choice customers pick before adding to cart — e.g. &quot;Color&quot; with values
        &quot;Red, Blue, Black&quot;. Leave empty if this product has no variants.
      </span>
      {rows.map((row, i) => (
        <div
          key={i}
          className="admin-list-item"
          style={{ display: 'grid', gap: '0.5rem', gridTemplateColumns: '1fr 2fr auto', alignItems: 'end' }}
        >
          <div>
            <label>Option name</label>
            <input
              type="text"
              name="option_name"
              value={row.name}
              onChange={(e) => update(i, { name: e.target.value })}
              placeholder="e.g. Color"
            />
          </div>
          <div>
            <label>Values (comma separated)</label>
            <input
              type="text"
              name="option_values"
              value={row.values}
              onChange={(e) => update(i, { values: e.target.value })}
              placeholder="e.g. Red, Blue, Black"
            />
          </div>
          <button type="button" className="admin-btn admin-btn-sm admin-btn-danger" onClick={() => removeRow(i)}>
            Remove
          </button>
        </div>
      ))}
      <button type="button" className="admin-btn admin-btn-sm" onClick={addRow}>
        + Add option
      </button>
    </div>
  );
}
