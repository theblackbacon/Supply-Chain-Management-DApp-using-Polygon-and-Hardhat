"use client";

import { FormEvent, useState } from "react";
import { ProductHistoryItem, statusLabel, shortAddress } from "@/lib/contract";

type ProductHistoryPanelProps = {
  onLoad: (productId: string) => Promise<ProductHistoryItem[]>;
};

export default function ProductHistoryPanel({ onLoad }: ProductHistoryPanelProps) {
  const [productId, setProductId] = useState("");
  const [history, setHistory] = useState<ProductHistoryItem[]>([]);

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    const records = await onLoad(productId);
    setHistory(records);
  };

  return (
    <section className="panel fade-up">
      <h2 className="text-lg font-semibold text-ink [font-family:var(--font-heading)]">Audit Trail</h2>
      <p className="mb-4 text-sm text-slate-700 [font-family:var(--font-body)]">
        View complete immutable product transfer history.
      </p>

      <form className="mb-5 flex flex-col gap-3 sm:flex-row" onSubmit={submit}>
        <input
          className="input"
          type="number"
          min="1"
          placeholder="Enter Product ID"
          value={productId}
          onChange={(e) => setProductId(e.target.value)}
          required
        />
        <button className="btn-primary sm:min-w-40" type="submit">
          Load History
        </button>
      </form>

      <div className="space-y-3">
        {history.length === 0 ? (
          <p className="rounded-xl bg-white/45 p-3 text-sm text-slate-700">No records loaded yet.</p>
        ) : (
          history.map((record, idx) => (
            <article className="rounded-xl bg-white/55 p-4" key={`${record.timestamp}-${idx}`}>
              <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
                <p className="text-sm font-semibold text-slate-800">Step {idx + 1}: {record.action}</p>
                <span className="rounded-full bg-ink px-2 py-1 text-xs text-white">
                  {statusLabel(Number(record.status))}
                </span>
              </div>
              <p className="text-xs text-slate-700">From: {record.from === "0x0000000000000000000000000000000000000000" ? "Genesis" : shortAddress(record.from)}</p>
              <p className="text-xs text-slate-700">To: {shortAddress(record.to)}</p>
              <p className="text-xs text-slate-700">Actor: {shortAddress(record.actor)}</p>
              <p className="text-xs text-slate-700">
                Time: {new Date(Number(record.timestamp) * 1000).toLocaleString()}
              </p>
            </article>
          ))
        )}
      </div>
    </section>
  );
}