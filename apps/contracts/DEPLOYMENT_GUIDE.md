# Deploying to Celo Sepolia Testnet

This guide will help you deploy your smart contracts to the Celo Sepolia testnet for MiniPay development.

## Prerequisites

1. **Get a wallet with a private key**

   - Use MetaMask, Valora, or any Ethereum-compatible wallet
   - Export your private key (⚠️ use a test wallet only!)

2. **Get test CELO tokens**

   - Visit the Celo Sepolia faucet: https://faucet.celo.org/celo-sepolia
   - Enter your wallet address
   - Request test tokens (you'll receive CELO for gas fees)

3. **(Optional) Get a Celoscan API key**
   - Visit: https://celoscan.io/apis
   - Sign up and create an API key
   - This is needed for contract verification

## Setup

1. **Create your `.env` file**

   ```bash
   cd apps/contracts
   cp .env.example .env
   ```

2. **Edit the `.env` file**

   ```bash
   # Add your private key (without 0x prefix)
   PRIVATE_KEY=your_private_key_here

   # (Optional) Add your Celoscan API key
   CELOSCAN_API_KEY=your_api_key_here
   ```

## Deployment

1. **Compile your contracts**

   ```bash
   pnpm compile
   ```

2. **Run tests** (optional but recommended)

   ```bash
   pnpm test
   ```

3. **Deploy to Sepolia**

   ```bash
   pnpm deploy:sepolia
   ```

4. **Verify your contract** (if you have a Celoscan API key)
   ```bash
   pnpm verify --network sepolia <CONTRACT_ADDRESS> <CONSTRUCTOR_ARGS>
   ```

## Network Details

- **Network Name**: Celo Sepolia Testnet
- **Chain ID**: 11142220
- **RPC URL**: https://forno.celo-sepolia.celo-testnet.org
- **Block Explorer**: https://celo-sepolia.blockscout.com
- **Faucet**: https://faucet.celo.org/celo-sepolia

## Adding Sepolia to MetaMask

1. Open MetaMask
2. Click on the network dropdown
3. Click "Add Network" → "Add a network manually"
4. Enter the following details:
   - **Network Name**: Celo Sepolia Testnet
   - **RPC URL**: https://forno.celo-sepolia.celo-testnet.org
   - **Chain ID**: 11142220
   - **Currency Symbol**: CELO
   - **Block Explorer**: https://celo-sepolia.blockscout.com

## Troubleshooting

### "Insufficient funds" error

- Make sure you have test CELO in your wallet
- Visit the faucet: https://faucet.celo.org/celo-sepolia

### "Invalid private key" error

- Ensure your private key is in the `.env` file without the `0x` prefix
- Make sure there are no extra spaces or quotes

### Contract verification fails

- Check that your Celoscan API key is correct
- Make sure you're using the correct constructor arguments
- Try again after a few minutes (sometimes the API is slow)

## Next Steps

After deployment:

1. Note your contract address
2. Update your frontend configuration with the contract address
3. Test your contract on Sepolia before deploying to mainnet
4. Share your contract on the block explorer for others to verify

## Security Reminders

- ⚠️ **NEVER** use a private key that holds real funds
- ⚠️ **NEVER** commit your `.env` file to version control
- ✅ Always use a dedicated test wallet for development
- ✅ Test thoroughly on Sepolia before mainnet deployment
