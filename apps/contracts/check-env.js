require("dotenv").config();

console.log("\n=== Environment Check ===\n");

if (!process.env.PRIVATE_KEY) {
  console.log("❌ PRIVATE_KEY is not set in .env file");
  process.exit(1);
}

const key = process.env.PRIVATE_KEY;

console.log("Private Key Length:", key.length);
console.log("Starts with 0x:", key.startsWith("0x"));
console.log("First 6 characters:", key.substring(0, 6));

if (!key.startsWith("0x")) {
  console.log("\n❌ ERROR: Private key must start with 0x");
  console.log("✅ FIX: Add 0x prefix to your private key in .env file");
  console.log("\nCurrent format: PRIVATE_KEY=" + key.substring(0, 10) + "...");
  console.log("Should be:      PRIVATE_KEY=0x" + key.substring(0, 10) + "...");
} else if (key.length !== 66) {
  console.log(
    "\n⚠️  WARNING: Private key should be 66 characters (0x + 64 hex chars)"
  );
  console.log("Current length:", key.length);
} else {
  console.log("\n✅ Private key format looks correct!");
}

console.log("\n========================\n");
