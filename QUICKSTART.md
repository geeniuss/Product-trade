# 🚀 Quick Start Guide

Get Product Trade running in 5 minutes!

## Step 1: Clone & Install (2 min)

```bash
# Clone the repository
git clone https://github.com/yourusername/product-trade.git
cd product-trade

# Install dependencies
npm install
```

## Step 2: Environment Setup (1 min)

Create `.env.local` file:

```env
NEXT_PUBLIC_WALLETCONNECT_PROJECT_ID=get_from_walletconnect
NEXT_PUBLIC_PRODUCT_TRADE_CONTRACT=deploy_contract_first
NEXT_PUBLIC_USDC_CONTRACT=0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913
NEXT_PUBLIC_FEE_COLLECTOR=your_wallet_address
```

### Get WalletConnect Project ID:
1. Go to [cloud.walletconnect.com](https://cloud.walletconnect.com)
2. Sign up / Sign in
3. Create a new project
4. Copy the Project ID

## Step 3: Deploy Smart Contract (Optional for testing)

### Quick Option - Use Remix:
1. Open [remix.ethereum.org](https://remix.ethereum.org)
2. Create `ProductTrade.sol` and paste contract from `contracts/ProductTrade.sol`
3. Compile with Solidity 0.8.20
4. Connect MetaMask to Base network
5. Deploy with:
   - USDC: `0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913`
   - Fee Collector: Your address
6. Copy deployed contract address to `.env.local`

### For Testing Without Deploying:
You can run the frontend without deploying by keeping the default contract address. The UI will work but transactions will fail (which is fine for UI testing).

## Step 4: Run Development Server (30 sec)

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

## Step 5: Connect Wallet & Test

1. Click "Connect Wallet" in the header
2. Connect MetaMask to Base network
3. Explore the marketplace!

## Deploy to Vercel (1 min)

```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel
```

Or push to GitHub and import to Vercel dashboard.

## What's Next?

- ✅ Customize branding in `app/globals.css`
- ✅ Add your logo in `public/`
- ✅ Deploy contract to Base mainnet
- ✅ Update contract addresses
- ✅ Test listing and buying flow
- ✅ Launch! 🎉

## Need Help?

- 📖 Read full [README.md](./README.md)
- 🚀 Check [DEPLOYMENT.md](./DEPLOYMENT.md)
- 💬 Open an issue on GitHub

---

**You're ready to trade! 🔥**
