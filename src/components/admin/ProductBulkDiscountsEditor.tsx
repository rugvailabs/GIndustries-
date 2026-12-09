'use client';

import { useState } from 'react';

type TierRow = { minQty: string; maxQty: string; percentOff: string };

export default function ProductBulkDiscountsEditor({
  initial,
}: {
  initial?: { minQty: number; maxQty: number | null; percentOff: number }[];
}) {
  const [rows, setRows] = useState<TierRow[]>(
    initial && initial.length > 0
      ? initial.map((t) => ({ minQty: String(t.minQty), maxQty: t.maxQty === null ? '' : String(t.maxQty), percentOff: String(t.percentOff) }))
      : [],
  );

  function addRow() {
    setRows((r) => [...r, { minQty: '', maxQty: '', percentOff: '' }]);
  }

  function removeRow(i: number) {
    setRows((r) => r.filter((_, idx) => idx !== i));
  }

  function update(i: number, patch: Partial<TierRow>) {
    setRows((r) => r.map((row, idx) => (idx === i ? { ...row, ...patch } : row)));
  }

  return (
    <div className="admin-field">
      <label>Bulk / quantity discounts</label>
      <span className="hint">
        e.g. &quot;5 to 15 → 5% off&quot;, &quot;15+ → 10% off&quot;. Leave &quot;Max qty&quot; blank for an open-ended top tier (&quot;or more&quot;).
        Applied automatically in the cart and at checkout.
      </span>
      {rows.map((row, i) => (
        <div key={i} style={{ display: 'grid', gap: '0.5rem', gridTemplateColumns: '1fr 1fr 1fr auto', alignItems: 'center' }}>
          <input
            type="number"
            min="1"
            step="1"
            name="discount_min_qty"
            value={row.minQty}
            onChange={(e) => update(i, { minQty: e.target.value })}
            placeholder="Min qty"
          />
          <input
            type="number"
            min="1"
            step="1"
            name="discount_max_qty"
            value={row.maxQty}
            onChange={(e) => update(i, { maxQty: e.target.value })}
            placeholder="Max qty (blank = or more)"
          />
          <input
            type="number"
            min="0"
            max="100"
            step="0.01"
            name="discount_percent"
            value={row.percentOff}
            onChange={(e) => update(i, { percentOff: e.target.value })}
            placeholder="% off"
          />
          <button type="button" className="admin-btn admin-btn-sm admin-btn-danger" onClick={() => removeRow(i)}>Remove</button>
        </div>
      ))}
      <button type="button" className="admin-btn admin-btn-sm" onClick={addRow}>+ Add discount tier</button>
    </div>
  );
}
