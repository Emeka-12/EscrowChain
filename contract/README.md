# Contract Environment

## Prerequisites

- Rust toolchain
- Soroban CLI (`stellar`)

## Setup

1. Copy `.env.example` to `.env`.
2. Build the contract:
   ```bash
   cargo build --target wasm32-unknown-unknown --release
   ```
3. Run tests (when added):
   ```bash
   cargo test
   ```
