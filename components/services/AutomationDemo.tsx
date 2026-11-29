'use client';

import { useState } from 'react';

const FLOW_STEPS = [
  'Sample invoice',
  'Extracted fields',
  'Human review',
  'Export',
];

export function AutomationDemo() {
  const [supplier, setSupplier] = useState('Example Supplies');
  const [invoiceNumber, setInvoiceNumber] = useState('INV-1042');
  const [total, setTotal] = useState('৳12,500');
  const [confirmed, setConfirmed] = useState(false);

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-white/10 dark:bg-[#0d1118] sm:p-8">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-4 dark:border-white/10">
        <div>
          <span className="inline-flex items-center gap-1.5 rounded-full border border-blue-200 bg-blue-50 px-2.5 py-0.5 text-[11px] font-semibold text-blue-700 dark:border-blue-500/30 dark:bg-blue-500/10 dark:text-blue-300">
            Illustrative workflow demo
          </span>
          <h3 className="mt-2 text-lg font-semibold text-slate-950 dark:text-white">
            How invoice extraction with human review works
          </h3>
        </div>
        <button
          type="button"
          onClick={() => {
            setSupplier('Example Supplies');
            setInvoiceNumber('INV-1042');
            setTotal('৳12,500');
            setConfirmed(false);
          }}
          className="text-xs font-medium text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white"
        >
          Reset sample
        </button>
      </div>

      {/* Flow Steps */}
      <div className="mt-5 flex flex-wrap items-center gap-2 text-xs font-medium">
        {FLOW_STEPS.map((step, i) => (
          <div key={step} className="flex items-center gap-2">
            <span className="rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1 text-slate-700 dark:border-white/10 dark:bg-white/[0.04] dark:text-slate-200">
              {i + 1}. {step}
            </span>
            {i < FLOW_STEPS.length - 1 && (
              <span className="text-slate-400" aria-hidden="true">→</span>
            )}
          </div>
        ))}
      </div>

      {/* Editable Review Table */}
      <div className="mt-5 overflow-hidden rounded-xl border border-slate-200 dark:border-white/10">
        <table className="w-full text-left text-sm">
          <thead className="bg-slate-50 text-xs font-semibold uppercase tracking-wider text-slate-500 dark:bg-white/[0.03] dark:text-slate-400">
            <tr>
              <th className="px-4 py-3">Extracted field</th>
              <th className="px-4 py-3">Review</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-200 dark:divide-white/10">
            <tr>
              <td className="px-4 py-3">
                <label htmlFor="demo-supplier" className="block text-xs text-slate-500 dark:text-slate-400">
                  Supplier
                </label>
                <input
                  id="demo-supplier"
                  value={supplier}
                  onChange={(e) => {
                    setSupplier(e.target.value);
                    setConfirmed(false);
                  }}
                  className="mt-1 w-full rounded-lg border border-slate-200 bg-transparent px-2.5 py-1.5 text-sm font-medium text-slate-900 focus:border-blue-600 focus:outline-none dark:border-white/10 dark:text-white"
                />
              </td>
              <td className="px-4 py-3 text-xs font-medium text-blue-600 dark:text-blue-400">
                Editable
              </td>
            </tr>
            <tr>
              <td className="px-4 py-3">
                <label htmlFor="demo-inv" className="block text-xs text-slate-500 dark:text-slate-400">
                  Invoice number
                </label>
                <input
                  id="demo-inv"
                  value={invoiceNumber}
                  onChange={(e) => {
                    setInvoiceNumber(e.target.value);
                    setConfirmed(false);
                  }}
                  className="mt-1 w-full rounded-lg border border-slate-200 bg-transparent px-2.5 py-1.5 text-sm font-medium text-slate-900 focus:border-blue-600 focus:outline-none dark:border-white/10 dark:text-white"
                />
              </td>
              <td className="px-4 py-3 text-xs font-medium text-blue-600 dark:text-blue-400">
                Editable
              </td>
            </tr>
            <tr>
              <td className="px-4 py-3">
                <label htmlFor="demo-total" className="block text-xs text-slate-500 dark:text-slate-400">
                  Total
                </label>
                <input
                  id="demo-total"
                  value={total}
                  onChange={(e) => {
                    setTotal(e.target.value);
                    setConfirmed(false);
                  }}
                  className="mt-1 w-full rounded-lg border border-slate-200 bg-transparent px-2.5 py-1.5 text-sm font-semibold text-slate-900 focus:border-blue-600 focus:outline-none dark:border-white/10 dark:text-white"
                />
              </td>
              <td className="px-4 py-3 text-xs font-medium text-amber-600 dark:text-amber-400">
                Confirm before export
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
        <p className="text-xs text-slate-500 dark:text-slate-400">
          {confirmed
            ? 'Preview ready below. Your team can review or adjust before exporting.'
            : 'Edit any field above, then confirm to preview the export row.'}
        </p>
        <button
          type="button"
          onClick={() => setConfirmed(true)}
          className={`rounded-xl px-4 py-2 text-xs font-semibold transition-colors ${
            confirmed
              ? 'bg-emerald-600 text-white'
              : 'bg-slate-950 text-white hover:bg-blue-700 dark:bg-white dark:text-slate-950 dark:hover:bg-blue-100'
          }`}
        >
          {confirmed ? 'Export preview ready ✓' : 'Confirm & preview export'}
        </button>
      </div>

      {confirmed && (
        <div className="mt-5 rounded-xl border border-emerald-200 bg-emerald-50/60 p-4 dark:border-emerald-900/50 dark:bg-emerald-950/25">
          <p className="text-xs font-semibold text-emerald-800 dark:text-emerald-300">
            Export preview (CSV / Excel row)
          </p>
          <div className="mt-2 overflow-x-auto rounded-lg border border-emerald-200/80 bg-white dark:border-emerald-900/40 dark:bg-[#0d1118]">
            <table className="w-full text-left text-xs">
              <thead className="bg-emerald-50/80 font-semibold text-slate-600 dark:bg-white/[0.04] dark:text-slate-300">
                <tr>
                  <th className="px-3 py-2">Supplier</th>
                  <th className="px-3 py-2">Invoice #</th>
                  <th className="px-3 py-2">Total</th>
                  <th className="px-3 py-2">Status</th>
                </tr>
              </thead>
              <tbody>
                <tr className="text-slate-900 dark:text-white">
                  <td className="px-3 py-2 font-medium">{supplier}</td>
                  <td className="px-3 py-2 font-mono">{invoiceNumber}</td>
                  <td className="px-3 py-2 font-semibold">{total}</td>
                  <td className="px-3 py-2 text-emerald-700 dark:text-emerald-400">Approved</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}
