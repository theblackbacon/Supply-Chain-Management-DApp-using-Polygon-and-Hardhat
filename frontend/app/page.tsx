"use client";

import { useState } from "react";
import { ethers } from "ethers";
import ProductHistoryPanel from "@/components/ProductHistoryPanel";
import RegisterProductForm from "@/components/RegisterProductForm";
import RoleManagerForm from "@/components/RoleManagerForm";
import TransferOwnershipForm from "@/components/TransferOwnershipForm";
import WalletBar from "@/components/WalletBar";
import { getContractWithSigner, ProductHistoryItem } from "@/lib/contract";

export default function HomePage() {
  const [wallet, setWallet] = useState("");
  const [chainId, setChainId] = useState("");
  const [message, setMessage] = useState("Ready");
  const [busy, setBusy] = useState(false);

  async function connectWallet() {
    setBusy(true);
    try {
      const { provider, signer } = await getContractWithSigner();
      const network = await provider.getNetwork();
      setWallet(await signer.getAddress());
      setChainId(network.chainId.toString());
      setMessage("Wallet connected.");
    } catch (err) {
      setMessage(formatError(err));
    } finally {
      setBusy(false);
    }
  }

  async function registerProduct(productId: string, name: string, description: string) {
    return handleTx(async () => {
      const { contract } = await getContractWithSigner();
      const tx = await contract.registerProduct(BigInt(productId), name, description);
      await tx.wait();
      return `Product ${productId} registered.`;
    });
  }

  async function transferOwnership(productId: string, newOwner: string) {
    if (!ethers.isAddress(newOwner)) {
      throw new Error("Invalid destination address.");
    }

    return handleTx(async () => {
      const { contract } = await getContractWithSigner();
      const tx = await contract.transferOwnership(BigInt(productId), newOwner);
      await tx.wait();
      return `Product ${productId} transferred to ${newOwner}.`;
    });
  }

  async function assignRole(role: string, account: string) {
    if (!ethers.isAddress(account)) {
      throw new Error("Invalid account address.");
    }

    return handleTx(async () => {
      const { contract } = await getContractWithSigner();

      const roleValue =
        role === "MANUFACTURER"
          ? await contract.MANUFACTURER_ROLE()
          : role === "DISTRIBUTOR"
            ? await contract.DISTRIBUTOR_ROLE()
            : role === "RETAILER"
              ? await contract.RETAILER_ROLE()
              : await contract.CUSTOMER_ROLE();

      const tx = await contract.assignRole(roleValue, account);
      await tx.wait();
      return `Assigned ${role} role to ${account}.`;
    });
  }

  async function loadHistory(productId: string): Promise<ProductHistoryItem[]> {
    setBusy(true);
    try {
      const { contract } = await getContractWithSigner();
      const records = (await contract.getProductHistory(BigInt(productId))) as ProductHistoryItem[];
      setMessage(`Loaded ${records.length} history records for Product ${productId}.`);
      return records;
    } catch (err) {
      setMessage(formatError(err));
      return [];
    } finally {
      setBusy(false);
    }
  }

  async function handleTx(fn: () => Promise<string>) {
    setBusy(true);
    try {
      const ok = await fn();
      setMessage(ok);
    } catch (err) {
      setMessage(formatError(err));
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="space-y-6">
      <WalletBar wallet={wallet} chainId={chainId} onConnect={connectWallet} />

      <section className="panel fade-up">
        <p className="text-sm font-medium text-slate-800">
          Status: <span className="text-ink">{busy ? "Processing transaction..." : message}</span>
        </p>
      </section>

      <div className="grid gap-6 lg:grid-cols-3">
        <RegisterProductForm onSubmit={registerProduct} />
        <TransferOwnershipForm onSubmit={transferOwnership} />
        <RoleManagerForm onSubmit={assignRole} />
      </div>

      <ProductHistoryPanel onLoad={loadHistory} />
    </div>
  );
}

function formatError(error: unknown): string {
  if (error instanceof Error) {
    return error.message;
  }
  return "An unknown error occurred.";
}