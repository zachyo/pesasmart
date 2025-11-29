# 🚀 Quick Reference: Celo Sepolia Configuration

## Network Information

| Property            | Value                                       |
| ------------------- | ------------------------------------------- |
| **Network Name**    | Celo Sepolia Testnet                        |
| **Chain ID**        | 11142220                                    |
| **RPC URL**         | https://forno.celo-sepolia.celo-testnet.org |
| **Block Explorer**  | https://celo-sepolia.blockscout.com         |
| **Faucet**          | https://faucet.celo.org/celo-sepolia        |
| **Currency Symbol** | CELO                                        |

## Quick Commands

```bash
# Contracts
cd apps/contracts
pnpm compile                 # Compile contracts
pnpm test                    # Run tests
pnpm deploy:sepolia          # Deploy to Sepolia

# Web App
cd apps/web
npm run dev                  # Start dev server
```

## Environment Setup

```bash
# 1. Create .env file
cd apps/contracts
cp .env.example .env

# 2. Add your private key (without 0x prefix)
echo "PRIVATE_KEY=your_key_here" >> .env

# 3. (Optional) Add Celoscan API key
echo "CELOSCAN_API_KEY=your_api_key" >> .env
```

## Get Test Tokens

1. Visit: https://faucet.celo.org/celo-sepolia
2. Enter your wallet address
3. Click "Get CELO"
4. Wait ~30 seconds for tokens to arrive

## Add to MetaMask

**Quick Add URL**: https://chainlist.org/?search=celo+sepolia

**Manual Setup**:

- Network Name: `Celo Sepolia Testnet`
- RPC URL: `https://forno.celo-sepolia.celo-testnet.org`
- Chain ID: `11142220`
- Currency Symbol: `CELO`
- Block Explorer: `https://celo-sepolia.blockscout.com`

## Verify Contract

```bash
pnpm verify --network sepolia <CONTRACT_ADDRESS> <CONSTRUCTOR_ARGS>
```

## Troubleshooting

| Issue                 | Solution                     |
| --------------------- | ---------------------------- |
| Insufficient funds    | Get test CELO from faucet    |
| Invalid private key   | Remove `0x` prefix from key  |
| Network not found     | Check RPC URL is correct     |
| Contract not verified | Wait a few minutes and retry |

## Important Links

- 📖 [Deployment Guide](./apps/contracts/DEPLOYMENT_GUIDE.md)
- 📝 [Full Update Summary](./SEPOLIA_UPDATE.md)
- 🔗 [Celo Docs](https://docs.celo.org)
- 🌐 [Sepolia Explorer](https://celo-sepolia.blockscout.com)
- 💧 [Sepolia Faucet](https://faucet.celo.org/celo-sepolia)

## Security Checklist

- [ ] Using a test wallet (not real funds)
- [ ] `.env` file is in `.gitignore`
- [ ] Private key has no `0x` prefix
- [ ] Got test CELO from faucet
- [ ] Tested on Sepolia before mainnet
