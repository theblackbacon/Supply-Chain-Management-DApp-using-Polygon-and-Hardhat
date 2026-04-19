# Supply Chain DApp on Polygon Amoy

This workspace contains:

- `hardhat/`: Solidity contract, Hardhat config, deployment script
- `frontend/`: Next.js App Router UI using Tailwind and Ethers.js

## 1) Smart Contract

Contract file (as required):

- `hardhat/contracts/hassan_mustafa_supplychain.sol`

## 2) Hardhat Setup

```bash
cd hardhat
npm install
cp .env.example .env
# edit .env and set only PRIVATE_KEY
npx hardhat compile
npx hardhat run scripts/deploy.ts --network amoy
```

## 3) Frontend Setup

```bash
cd frontend
npm install
cp .env.local.example .env.local
npm run dev
```

Ensure `NEXT_PUBLIC_CONTRACT_ADDRESS` in `.env.local` points to your deployed contract.