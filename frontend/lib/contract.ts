import { ethers } from "ethers";

declare global {
  interface Window {
    ethereum?: ethers.Eip1193Provider;
  }
}

export const CONTRACT_ADDRESS =
  process.env.NEXT_PUBLIC_CONTRACT_ADDRESS ?? "";

export const SUPPLY_CHAIN_ABI = [
  "function MANUFACTURER_ROLE() view returns (bytes32)",
  "function DISTRIBUTOR_ROLE() view returns (bytes32)",
  "function RETAILER_ROLE() view returns (bytes32)",
  "function CUSTOMER_ROLE() view returns (bytes32)",
  "function registerProduct(uint256 productId, string name, string description)",
  "function transferOwnership(uint256 productId, address newOwner)",
  "function getProduct(uint256 productId) view returns ((uint256 productId, string name, string description, address currentOwner, uint8 status, bool exists))",
  "function getProductHistory(uint256 productId) view returns ((uint256 timestamp, address from, address to, uint8 status, address actor, string action)[])",
  "function assignRole(bytes32 role, address account)",
  "function hasRole(bytes32 role, address account) view returns (bool)"
] as const;

export type ProductHistoryItem = {
  timestamp: bigint;
  from: string;
  to: string;
  status: number;
  actor: string;
  action: string;
};

export const STATUS_LABELS = ["Manufactured", "In Transit", "Delivered"];

export async function getBrowserProvider() {
  if (!window.ethereum) {
    throw new Error("MetaMask not detected. Please install MetaMask.");
  }
  return new ethers.BrowserProvider(window.ethereum);
}

export async function getContractWithSigner() {
  if (!CONTRACT_ADDRESS) {
    throw new Error("Contract address is missing in NEXT_PUBLIC_CONTRACT_ADDRESS.");
  }
  const provider = await getBrowserProvider();
  const signer = await provider.getSigner();
  const contract = new ethers.Contract(CONTRACT_ADDRESS, SUPPLY_CHAIN_ABI, signer);
  return { provider, signer, contract };
}

export function shortAddress(addr: string) {
  return `${addr.slice(0, 6)}...${addr.slice(-4)}`;
}

export function statusLabel(status: number) {
  return STATUS_LABELS[status] ?? "Unknown";
}