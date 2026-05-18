# EscrowChain Protocol V1.0: The Value-Shield Escrow

### 🌍 Solving Emerging Market Volatility

In many emerging markets, the time between "committing to a trade" and "final settlement" can see a 5-10% currency devaluation. This protocol uses Stellar's Soroban smart contracts and Path Payments to guarantee a fixed local currency payout for Sellers while keeping Buyer funds in USDC.

## 🚀 Core Features

- **Fixed-Fiat Guarantee:** Sellers receive exactly the agreed-upon amount (e.g., ₦100,000), regardless of market swings.
- **The Buffer Pot:** Automated handling of currency appreciation. Excess USDC is stored as a "float" or returned to the buyer.
- **Non-Custodial Multi-sig:** 2-of-3 arbitration logic (Buyer, Seller, Arbitrator) ensures funds are never controlled by a single central entity.
- **Atomic Path Payments:** Leveraging Stellar’s DEX to swap USDC to local fiat tokens (NGN, GHS, KES) at the moment of release.

## 🛠 Tech Stack

- **Smart Contracts:** Soroban (Rust-based)
- **Network:** Stellar
- **Operations:** `PathPaymentStrictReceive`
- **Storage:** Instance Storage (for Buffer management)

## 📁 Project Structure

```
EscrowChain/
├── contract/   # Soroban smart contract (Rust)
├── backend/    # API service (Node.js + TypeScript)
└── frontend/   # Web app (Vite + React + TypeScript)
```

## ⚙️ Environment Setup

### 1) Contract (Soroban / Rust)

```bash
cd contract
cp .env.example .env
cargo build --target wasm32-unknown-unknown --release
```

### 2) Backend (Node.js / TypeScript)

```bash
cd backend
cp .env.example .env
npm install
npm run dev
```

Backend defaults to `http://localhost:4000`.

### 3) Frontend (Vite / React)

```bash
cd frontend
cp .env.example .env
npm install
npm run dev
```

Frontend defaults to `http://localhost:5173` and reads backend URL from `VITE_API_URL`.

## 🧪 Optional Workspace Commands

From the repository root:

```bash
npm run install:js
npm run dev:backend
npm run dev:frontend
```
