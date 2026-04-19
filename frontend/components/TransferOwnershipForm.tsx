"use client";

import { FormEvent, useState } from "react";

type TransferOwnershipFormProps = {
  onSubmit: (productId: string, newOwner: string) => Promise<void>;
};

export default function TransferOwnershipForm({ onSubmit }: TransferOwnershipFormProps) {
  const [productId, setProductId] = useState("");
  const [newOwner, setNewOwner] = useState("");

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    await onSubmit(productId, newOwner);
  };

  return (
    <section className="panel fade-up">
      <h2 className="text-lg font-semibold text-ink [font-family:var(--font-heading)]">Transfer Ownership</h2>
      <p className="mb-4 text-sm text-slate-700 [font-family:var(--font-body)]">
        Transfer product through valid role progression.
      </p>
      <form className="space-y-3" onSubmit={submit}>
        <input
          className="input"
          type="number"
          min="1"
          placeholder="Product ID"
          value={productId}
          onChange={(e) => setProductId(e.target.value)}
          required
        />
        <input
          className="input"
          type="text"
          placeholder="New Owner Address (0x...)"
          value={newOwner}
          onChange={(e) => setNewOwner(e.target.value)}
          required
        />
        <button className="btn-primary w-full" type="submit">
          Transfer
        </button>
      </form>
    </section>
  );
}