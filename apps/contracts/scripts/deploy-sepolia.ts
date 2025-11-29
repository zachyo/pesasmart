import hre from "hardhat";
import { formatEther, parseEther } from "viem";

async function main() {
  console.log("\n🚀 Deploying PesaSmartFaucet to Celo Sepolia (via Viem)...\n");

  // cUSD address on Sepolia
  const CUSD_ADDRESS_SEPOLIA = "0x6B172e333e2978484261D7eCC3DE491E79764BbC";

  console.log("Checking environment...");
  if (!process.env.PRIVATE_KEY) {
    console.error("❌ PRIVATE_KEY not found in process.env");
  } else {
    console.log(
      "✅ PRIVATE_KEY found (length: " + process.env.PRIVATE_KEY.length + ")"
    );
  }

  const clients = await hre.viem.getWalletClients();
  console.log("Wallet clients found:", clients.length);

  if (clients.length === 0) {
    console.error(
      "❌ No wallet clients found. Check your .env file and hardhat.config.ts"
    );
    process.exit(1);
  }

  const [deployer] = clients;
  const publicClient = await hre.viem.getPublicClient();

  console.log("Deploying with account:", deployer.account.address);

  const balance = await publicClient.getBalance({
    address: deployer.account.address,
  });
  console.log("Account balance:", formatEther(balance), "CELO\n");

  // Deploy the contract
  console.log("Deploying PesaSmartFaucet...");
  const faucet = await hre.viem.deployContract("PesaSmartFaucet", [
    CUSD_ADDRESS_SEPOLIA,
  ]);

  console.log("\n✅ PesaSmartFaucet deployed to:", faucet.address);
  console.log("\n📝 Contract Details:");
  console.log("   - Network: Celo Sepolia");
  console.log("   - Chain ID: 11142220");
  console.log("   - cUSD Token:", CUSD_ADDRESS_SEPOLIA);
  console.log("   - Deployer:", deployer.account.address);
  console.log("\n🔍 View on Explorer:");
  console.log(
    "   https://celo-sepolia.blockscout.com/address/" + faucet.address
  );

  console.log("\n✅ Deployment complete!\n");

  // Save deployment info
  const deploymentInfo = {
    network: "sepolia",
    chainId: 11142220,
    contractAddress: faucet.address,
    cUSDAddress: CUSD_ADDRESS_SEPOLIA,
    deployer: deployer.account.address,
    timestamp: new Date().toISOString(),
    blockNumber: await publicClient.getBlockNumber(),
  };

  console.log(
    "Deployment Info:",
    JSON.stringify(
      deploymentInfo,
      (key, value) => (typeof value === "bigint" ? value.toString() : value),
      2
    )
  );
}

main()
  .then(() => process.exit(0))
  .catch((error) => {
    console.error(error);
    process.exit(1);
  });
