# ✅ Sepolia Deployment Checklist

Use this checklist to ensure a smooth deployment to Celo Sepolia testnet.

## Pre-Deployment

### 1. Environment Setup

- [ ] Created `.env` file in `apps/contracts/`
  ```bash
  cd apps/contracts
  cp .env.example .env
  ```
- [ ] Added private key to `.env` (without `0x` prefix)
- [ ] Verified `.env` is in `.gitignore`
- [ ] (Optional) Added Celoscan API key for verification

### 2. Wallet Preparation

- [ ] Using a dedicated test wallet (NOT a wallet with real funds)
- [ ] Wallet address noted: `_______________________`
- [ ] Got test CELO from faucet: https://faucet.celo.org/celo-sepolia
- [ ] Confirmed test CELO received (check balance on explorer)

### 3. Contract Preparation

- [ ] Reviewed contract code for security issues
- [ ] Updated contract parameters if needed
- [ ] Contracts compile successfully
  ```bash
  cd apps/contracts
  pnpm compile
  ```
- [ ] All tests pass
  ```bash
  pnpm test
  ```

## Deployment

### 4. Deploy to Sepolia

- [ ] Deployed contracts to Sepolia
  ```bash
  pnpm deploy:sepolia
  ```
- [ ] Deployment transaction confirmed
- [ ] Contract address noted: `_______________________`
- [ ] Deployment transaction hash: `_______________________`

### 5. Verify Contract (Optional)

- [ ] Contract verified on Blockscout
  ```bash
  pnpm verify --network sepolia <CONTRACT_ADDRESS> <CONSTRUCTOR_ARGS>
  ```
- [ ] Verification confirmed on explorer

## Post-Deployment

### 6. Update Frontend

- [ ] Updated contract address in frontend code
- [ ] Updated ABI if contract changed
  - Copy from: `apps/contracts/artifacts/contracts/YourContract.sol/YourContract.json`
  - Paste to: `apps/web/src/abi/`
- [ ] Verified wallet provider uses Sepolia (already configured)

### 7. Testing

- [ ] Frontend connects to Sepolia
- [ ] Can read from contract
- [ ] Can write to contract (transactions work)
- [ ] Tested in MiniPay browser
- [ ] All features working as expected

### 8. Documentation

- [ ] Updated README with contract address
- [ ] Documented any deployment-specific notes
- [ ] Shared contract on block explorer
- [ ] (Optional) Created deployment announcement

## Verification Links

After deployment, verify your contract at:

- **Block Explorer**: https://celo-sepolia.blockscout.com/address/YOUR_CONTRACT_ADDRESS
- **Faucet** (if you need more test tokens): https://faucet.celo.org/celo-sepolia

## Troubleshooting

### Common Issues

**"Insufficient funds for gas"**

- Solution: Get more test CELO from the faucet

**"Nonce too high"**

- Solution: Reset your MetaMask account (Settings → Advanced → Reset Account)

**"Contract verification failed"**

- Solution: Wait a few minutes and try again
- Check that constructor arguments are correct

**"Transaction reverted"**

- Solution: Check contract logic
- Ensure you have enough gas
- Verify constructor parameters

## Next Steps After Successful Deployment

1. **Test Thoroughly**

   - Test all contract functions
   - Test edge cases
   - Test with different wallets

2. **Monitor**

   - Watch for any issues
   - Monitor gas usage
   - Check transaction success rates

3. **Iterate**

   - Fix any bugs found
   - Redeploy if necessary
   - Keep testing until stable

4. **Prepare for Mainnet**
   - Document all changes
   - Security audit (if applicable)
   - Final testing round
   - Plan mainnet deployment

## Important Reminders

- ⚠️ **NEVER** use a wallet with real funds for testing
- ⚠️ **NEVER** commit your `.env` file
- ⚠️ **ALWAYS** test thoroughly before mainnet
- ✅ Keep track of all contract addresses
- ✅ Document any issues encountered
- ✅ Share findings with the team

## Deployment Log

| Date | Contract | Address | Tx Hash | Notes |
| ---- | -------- | ------- | ------- | ----- |
|      |          |         |         |       |
|      |          |         |         |       |
|      |          |         |         |       |

---

**Last Updated**: [Add date after deployment]
**Deployed By**: [Your name]
**Network**: Celo Sepolia Testnet (Chain ID: 11142220)
