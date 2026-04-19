"use client";

import { FormEvent, useState } from "react";

type RegisterProductFormProps = {
  onSubmit: (productId: string, name: string, description: string) => Promise<void>;
};

export default function RegisterProductForm({ onSubmit }: RegisterProductFormProps) {
  const [productId, setProductId] = useState("");
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    await onSubmit(productId, name, description);
  };

  return (
    <section className="panel fade-up">
      <h2 className="text-lg font-semibold text-ink [font-family:var(--font-heading)]">Register Product</h2>
      <p className="mb-4 text-sm text-slate-700 [font-family:var(--font-body)]">
        Manufacturer role only. Adds a new item to the immutable ledger.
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
          placeholder="Product Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
        />
        <textarea
          className="input min-h-24"
          placeholder="Description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          required
        />
        <button className="btn-primary w-full" type="submit">
          Register
        </button>
      </form>
    </section>
  );
}