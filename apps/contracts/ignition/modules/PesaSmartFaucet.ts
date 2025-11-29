import { buildModule } from "@nomicfoundation/hardhat-ignition/modules";

// cUSD Token Addresses for different networks
// Sepolia: 0x6B172e333e2978484261D7eCC3DE491E79764BbC
// Alfajores: 0x874069Fa1Eb16D44d622F2e0Ca25eeA172369bC1
// Mainnet: 0x765DE816845861e75A25fCA122bb6898B8B1282a

const CUSD_ADDRESS_SEPOLIA = "0x6B172e333e2978484261D7eCC3DE491E79764BbC";
const CUSD_ADDRESS_ALFAJORES = "0x874069Fa1Eb16D44d622F2e0Ca25eeA172369bC1";
const CUSD_ADDRESS_MAINNET = "0x765DE816845861e75A25fCA122bb6898B8B1282a";

const PesaSmartFaucetModule = buildModule("PesaSmartFaucetModule", (m) => {
  // Default to Sepolia for MiniPay development
  const cUSDAddress = m.getParameter("cUSDAddress", CUSD_ADDRESS_SEPOLIA);

  const faucet = m.contract("PesaSmartFaucet", [cUSDAddress]);

  return { faucet };
});

export default PesaSmartFaucetModule;
