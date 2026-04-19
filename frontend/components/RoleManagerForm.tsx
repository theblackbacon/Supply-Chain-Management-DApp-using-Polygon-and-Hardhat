"use client";

import { FormEvent, useState } from "react";

type RoleManagerFormProps = {
  onSubmit: (role: string, account: string) => Promise<void>;
};

const roleOptions = ["MANUFACTURER", "DISTRIBUTOR", "RETAILER", "CUSTOMER"];

export default function RoleManagerForm({ onSubmit }: RoleManagerFormProps) {
  const [role, setRole] = useState(roleOptions[1]);
  const [account, setAccount] = useState("");

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    await onSubmit(role, account);
  };

  return (
    <section className="panel fade-up">
      <h2 className="text-lg font-semibold text-ink [font-family:var(--font-heading)]">Assign Participant Role</h2>
      <p className="mb-4 text-sm text-slate-700 [font-family:var(--font-body)]">
        Admin utility for onboarding distributor, retailer, and customer accounts.
      </p>
      <form className="space-y-3" onSubmit={submit}>
        <select className="input" value={role} onChange={(e) => setRole(e.target.value)}>
          {roleOptions.map((opt) => (
            <option key={opt} value={opt}>
              {opt}
            </option>
          ))}
        </select>
        <input
          className="input"
          type="text"
          placeholder="Account Address (0x...)"
          value={account}
          onChange={(e) => setAccount(e.target.value)}
          required
        />
        <button className="btn-secondary w-full" type="submit">
          Assign Role
        </button>
      </form>
    </section>
  );
}