# Smart Contract Deployment Guide

This guide will help you deploy the ProductTrade smart contract to Base Network.

## Option 1: Using Remix IDE (Easiest)

### Step 1: Prepare Contract
1. Go to [Remix IDE](https://remix.ethereum.org)
2. Create a new file `ProductTrade.sol`
3. Copy the entire contract from `contracts/ProductTrade.sol`
4. Paste it into Remix

### Step 2: Install OpenZeppelin
1. In Remix, click on "File Explorer" (left panel)
2. Click on the plugin manager (bottom left)
3. Install "DGIT" plugin
4. Clone OpenZeppelin contracts:
   ```
   https://github.com/OpenZeppelin/openzeppelin-contracts
   ```

### Step 3: Compile
1. Go to "Solidity Compiler" tab
2. Select compiler version `0.8.20`
3. Click "Compile ProductTrade.sol"

### Step 4: Deploy to Base
1. Go to "Deploy & Run Transactions" tab
2. Set Environment to "Injected Provider - MetaMask"
3. Connect MetaMask and switch to Base Network
   - Network Name: Base
   - RPC URL: https://mainnet.base.org
   - Chain ID: 8453
   - Currency: ETH
   - Block Explorer: https://basescan.org

4. In the deploy section, enter constructor parameters:
   - `_usdcToken`: `0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913`
   - `_feeCollector`: Your wallet address (to receive fees)

5. Click "Deploy" and confirm in MetaMask

### Step 5: Verify Contract (Optional but Recommended)
1. Go to [BaseScan](https://basescan.org)
2. Find your deployed contract
3. Click "Verify and Publish"
4. Select compiler version `0.8.20`
5. Paste your contract code
6. Enter constructor parameters
7. Submit for verification

## Option 2: Using Hardhat

### Step 1: Install Hardhat
```bash
npm install --save-dev hardhat @nomicfoundation/hardhat-toolbox
```

### Step 2: Initialize Hardhat
```bash
npx hardhat init
```
Select "Create a TypeScript project"

### Step 3: Configure Hardhat
Create `hardhat.config.ts`:

```typescript
import { HardhatUserConfig } from "hardhat/config";
import "@nomicfoundation/hardhat-toolbox";

const config: HardhatUserConfig = {
  solidity: "0.8.20",
  networks: {
    base: {
      url: "https://mainnet.base.org",
      accounts: [process.env.PRIVATE_KEY!], // Add your private key to .env
      chainId: 8453,
    },
  },
  etherscan: {
    apiKey: {
      base: process.env.BASESCAN_API_KEY!, // Get from basescan.org
    },
  },
};

export default config;
```

### Step 4: Create Deployment Script
Create `scripts/deploy.ts`:

```typescript
import { ethers } from "hardhat";

async function main() {
  const USDC_ADDRESS = "0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913";
  const FEE_COLLECTOR = "YOUR_ADDRESS_HERE"; // Replace with your address

  const ProductTrade = await ethers.getContractFactory("ProductTrade");
  const productTrade = await ProductTrade.deploy(USDC_ADDRESS, FEE_COLLECTOR);

  await productTrade.waitForDeployment();

  const address = await productTrade.getAddress();
  console.log("ProductTrade deployed to:", address);
  console.log("USDC Token:", USDC_ADDRESS);
  console.log("Fee Collector:", FEE_COLLECTOR);
  
  console.log("\nUpdate these addresses in your .env.local file:");
  console.log(`NEXT_PUBLIC_PRODUCT_TRADE_CONTRACT=${address}`);
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
```

### Step 5: Deploy
```bash
npx hardhat run scripts/deploy.ts --network base
```

### Step 6: Verify
```bash
npx hardhat verify --network base DEPLOYED_CONTRACT_ADDRESS "0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913" "YOUR_FEE_COLLECTOR_ADDRESS"
```

## Post-Deployment Steps

### 1. Update Contract Addresses
Update `lib/contracts.ts`:
```typescript
export const CONTRACTS = {
  PRODUCT_TRADE: 'YOUR_DEPLOYED_ADDRESS_HERE',
  USDC: '0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913',
  FEE_COLLECTOR: 'YOUR_FEE_COLLECTOR_ADDRESS',
};
```

### 2. Update Environment Variables
Update `.env.local`:
```env
NEXT_PUBLIC_PRODUCT_TRADE_CONTRACT=your_deployed_address
```

### 3. Test the Contract
You can test the contract on BaseScan:
1. Go to your contract on BaseScan
2. Go to "Write Contract" tab
3. Connect your wallet
4. Try calling functions like `getActiveProducts()`

## Getting USDC for Testing

### Base Testnet (Sepolia)
1. Get test ETH from [Base Sepolia Faucet](https://www.coinbase.com/faucets/base-ethereum-goerli-faucet)
2. Swap test ETH for test USDC on Uniswap

### Base Mainnet
1. Bridge USDC from Ethereum mainnet using [Base Bridge](https://bridge.base.org)
2. Or buy on Base directly using a DEX

## Important Addresses on Base

- **USDC**: `0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913`
- **WETH**: `0x4200000000000000000000000000000000000006`
- **Base Bridge**: `https://bridge.base.org`

## Security Checklist

Before deploying to mainnet:

- [ ] Contract audited (recommended)
- [ ] Tested on testnet thoroughly
- [ ] Private key secured (use hardware wallet)
- [ ] Fee collector address is correct
- [ ] USDC address verified
- [ ] Emergency pause mechanism tested (if implemented)
- [ ] Access control verified
- [ ] Gas optimization done

## Troubleshooting

**Error: Insufficient funds**
- Ensure you have ETH on Base for gas fees

**Error: Contract already deployed**
- Use a new deployer address or nonce

**Error: Invalid constructor parameters**
- Double-check USDC address and fee collector address

**Verification failed**
- Ensure compiler version matches
- Check constructor parameters are correct
- Wait a few minutes and try again

## Support

For deployment issues:
- Check [Base Documentation](https://docs.base.org)
- Visit [Base Discord](https://discord.gg/base)
- Ask in community forums

---

Good luck with your deployment! 🚀
