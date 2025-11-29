# PesaSmart

Mobile-first "Learn-to-Earn" application on Celo.

## Setup

1.  **Install Dependencies**:
    ```bash
    pnpm install
    ```

2.  **Smart Contract**:
    *   Navigate to `apps/contracts`.
    *   Compile: `npm run compile`.
    *   Deploy: `npx hardhat ignition deploy ignition/modules/PesaSmartFaucet.ts --network alfajores`.
    *   Copy the deployed address.

3.  **Frontend**:
    *   Navigate to `apps/web`.
    *   Copy `.env.template` to `.env.local`.
    *   Update `NEXT_PUBLIC_FAUCET_ADDRESS` with the deployed address.
    *   Run: `npm run dev`.

## Features

*   **Learn**: Take quizzes on financial literacy.
*   **Earn**: Get paid in cUSD for passing quizzes.
*   **MiniPay**: Optimized for Opera Mini with invisible wallet connection.
