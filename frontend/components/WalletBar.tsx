"use client";

type WalletBarProps = {
  wallet: string;
  chainId: string;
  onConnect: () => Promise<void>;
};

export default function WalletBar({ wallet, chainId, onConnect }: WalletBarProps) {
  return (
    <section className="panel fade-up">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="text-lg font-semibold text-ink [font-family:var(--font-heading)]">
            Wallet Connection
          </h2>
          <p className="text-sm text-slate-700 [font-family:var(--font-body)]">
            Connect MetaMask to interact with the supply chain contract.
          </p>
        </div>
        <button className="btn-primary" onClick={onConnect}>
          {wallet ? "Reconnect" : "Connect MetaMask"}
        </button>
      </div>

      <div className="mt-4 grid gap-3 sm:grid-cols-2">
        <div className="rounded-xl bg-white/50 p-3">
          <p className="text-xs uppercase tracking-wider text-slate-600">Connected Wallet</p>
          <p className="mt-1 break-all text-sm font-medium text-slate-800">{wallet || "Not connected"}</p>
        </div>
        <div className="rounded-xl bg-white/50 p-3">
          <p className="text-xs uppercase tracking-wider text-slate-600">Chain ID</p>
          <p className="mt-1 text-sm font-medium text-slate-800">{chainId || "-"}</p>
        </div>
      </div>
    </section>
  );
}