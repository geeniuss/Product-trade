# 📦 Complete Installation Guide

This guide walks you through every step to get Product Trade running on your machine and deployed to production.

## Table of Contents
1. [Prerequisites](#prerequisites)
2. [Local Development Setup](#local-development-setup)
3. [Smart Contract Deployment](#smart-contract-deployment)
4. [Production Deployment](#production-deployment)
5. [Troubleshooting](#troubleshooting)

---

## Prerequisites

### Required Software
- **Node.js 18+** - [Download](https://nodejs.org/)
- **npm 9+** (comes with Node.js)
- **Git** - [Download](https://git-scm.com/)
- **MetaMask** - [Install Extension](https://metamask.io/)

### Required Accounts
- **WalletConnect Cloud** - [Sign up](https://cloud.walletconnect.com) (Free)
- **Vercel Account** - [Sign up](https://vercel.com) (Free, for deployment)
- **GitHub Account** - [Sign up](https://github.com) (Free, recommended)

### Optional but Recommended
- **VS Code** - [Download](https://code.visualstudio.com/)
- **BaseScan Account** - [Sign up](https://basescan.org) (for contract verification)

---

## Local Development Setup

### Step 1: Get the Code

#### Option A: Download ZIP
1. Download the project as ZIP
2. Extract to your desired location
3. Open terminal/command prompt in the extracted folder

#### Option B: Clone with Git (Recommended)
```bash
git clone https://github.com/yourusername/product-trade.git
cd product-trade
```

### Step 2: Automated Setup

Run the setup script:

**On macOS/Linux:**
```bash
chmod +x setup.sh
./setup.sh
```

**On Windows (PowerShell):**
```powershell
npm install
copy .env.example .env.local
```

### Step 3: Configure Environment

Open `.env.local` and update these values:

```env
# 1. Get WalletConnect Project ID
NEXT_PUBLIC_WALLETCONNECT_PROJECT_ID=your_project_id_here

# 2. Contract addresses (update after deployment)
NEXT_PUBLIC_PRODUCT_TRADE_CONTRACT=0x0000000000000000000000000000000000000000
NEXT_PUBLIC_USDC_CONTRACT=0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913
NEXT_PUBLIC_FEE_COLLECTOR=your_wallet_address_here
```

#### Getting WalletConnect Project ID:
1. Visit [cloud.walletconnect.com](https://cloud.walletconnect.com)
2. Sign up or sign in
3. Click "Create New Project"
4. Name it "Product Trade"
5. Copy the **Project ID**
6. Paste it in `.env.local`

### Step 4: Start Development Server

```bash
npm run dev
```

Your app will be running at [http://localhost:3000](http://localhost:3000)

🎉 **You can now explore the UI!** (Transactions won't work until you deploy the contract)

---

## Smart Contract Deployment

Choose one of these methods:

### Method 1: Remix IDE (Easiest - No Coding Required)

#### A. Prepare MetaMask
1. Open MetaMask
2. Add Base Network:
   - Network Name: **Base**
   - RPC URL: **https://mainnet.base.org**
   - Chain ID: **8453**
   - Currency Symbol: **ETH**
   - Block Explorer: **https://basescan.org**
3. Get some ETH on Base for gas fees

#### B. Deploy Contract
1. Go to [remix.ethereum.org](https://remix.ethereum.org)
2. Create new file: `ProductTrade.sol`
3. Copy entire content from `contracts/ProductTrade.sol`
4. Paste into Remix

5. **Compile:**
   - Click "Solidity Compiler" tab (left sidebar)
   - Select version **0.8.20**
   - Click "Compile ProductTrade.sol"
   - Wait for success ✓

6. **Deploy:**
   - Click "Deploy & Run" tab
   - Environment: **Injected Provider - MetaMask**
   - Connect MetaMask (should show Base network)
   - Expand deployment section
   - Enter constructor parameters:
     * `_usdcToken`: `0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913`
     * `_feeCollector`: Your wallet address (copy from MetaMask)
   - Click **Deploy**
   - Confirm transaction in MetaMask
   - Wait for confirmation ⏳

7. **Copy Contract Address:**
   - After deployment, click on deployed contract in Remix
   - Copy the contract address
   - Save it - you'll need it!

#### C. Verify Contract (Recommended)
1. Go to [basescan.org](https://basescan.org)
2. Search for your contract address
3. Click "Contract" → "Verify and Publish"
4. Fill in:
   - Compiler: **v0.8.20**
   - Optimization: **No**
   - Contract Code: (paste from Remix)
   - Constructor Arguments: (auto-filled)
5. Submit

### Method 2: Hardhat (For Developers)

```bash
# Install Hardhat
npm install --save-dev hardhat @nomicfoundation/hardhat-toolbox

# Initialize
npx hardhat init

# Create deployment script (see DEPLOYMENT.md)

# Deploy
npx hardhat run scripts/deploy.js --network base
```

See [DEPLOYMENT.md](./DEPLOYMENT.md) for detailed Hardhat setup.

---

## Update Configuration

After deploying the contract:

### 1. Update lib/contracts.ts

Open `lib/contracts.ts` and update:

```typescript
export const CONTRACTS = {
  PRODUCT_TRADE: 'YOUR_DEPLOYED_CONTRACT_ADDRESS', // ← Paste here
  USDC: '0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913',
  FEE_COLLECTOR: 'YOUR_WALLET_ADDRESS', // ← Your address
};
```

### 2. Update .env.local

```env
NEXT_PUBLIC_PRODUCT_TRADE_CONTRACT=your_deployed_contract_address
NEXT_PUBLIC_FEE_COLLECTOR=your_wallet_address
```

### 3. Restart Development Server

```bash
# Stop the server (Ctrl+C)
# Start again
npm run dev
```

🎊 **Everything should now work!** Try connecting your wallet and listing a product.

---

## Production Deployment

### Deploy to Vercel

#### Option 1: Via GitHub (Recommended)

1. **Push to GitHub:**
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git remote add origin https://github.com/yourusername/product-trade.git
   git push -u origin main
   ```

2. **Deploy on Vercel:**
   - Go to [vercel.com](https://vercel.com)
   - Click "New Project"
   - Import your GitHub repository
   - Configure:
     * Framework: **Next.js** (auto-detected)
     * Build Command: **npm run build**
     * Output Directory: **.next**
   
3. **Add Environment Variables:**
   - In Vercel dashboard → Settings → Environment Variables
   - Add all variables from `.env.local`:
     ```
     NEXT_PUBLIC_WALLETCONNECT_PROJECT_ID=...
     NEXT_PUBLIC_PRODUCT_TRADE_CONTRACT=...
     NEXT_PUBLIC_USDC_CONTRACT=0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913
     NEXT_PUBLIC_FEE_COLLECTOR=...
     ```

4. **Deploy:**
   - Click "Deploy"
   - Wait for build to complete
   - Visit your live site! 🚀

#### Option 2: Via Vercel CLI

```bash
# Install Vercel CLI
npm install -g vercel

# Login
vercel login

# Deploy
vercel

# Follow prompts
# Add environment variables when asked
```

### Custom Domain (Optional)

1. In Vercel dashboard → Settings → Domains
2. Add your domain
3. Update DNS records as instructed
4. Wait for SSL certificate (automatic)

---

## Troubleshooting

### Common Issues

#### "Cannot find module" errors
```bash
rm -rf node_modules package-lock.json
npm install
```

#### "Invalid Hook Call" error
- Clear Next.js cache: `rm -rf .next`
- Restart dev server: `npm run dev`

#### Wallet won't connect
- Ensure MetaMask is on Base Network (Chain ID: 8453)
- Clear browser cache
- Try different browser

#### Transactions fail
- Check you have ETH for gas on Base
- Verify contract addresses in `.env.local`
- Check contract is deployed on Base mainnet

#### Products not showing
- Verify contract address is correct
- Check BaseScan that contract has products
- Open browser console for errors

#### Build fails on Vercel
- Check all environment variables are set
- Ensure no TypeScript errors locally
- Check build logs for specific errors

### Getting Help

- **Documentation**: Check README.md and DEPLOYMENT.md
- **Contract Issues**: Verify on BaseScan
- **Deployment Issues**: Check Vercel logs
- **Network Issues**: Visit [Base Status](https://status.base.org)

### Reset Everything

If all else fails:

```bash
# Delete everything
rm -rf node_modules .next package-lock.json

# Fresh install
npm install

# Restart
npm run dev
```

---

## What You Built 🎉

You now have:
- ✅ Full Web3 marketplace
- ✅ Smart contract on Base
- ✅ User authentication with wallets
- ✅ Product listing & buying
- ✅ Escrow system
- ✅ NFT proof of ownership
- ✅ Chat messaging
- ✅ Notifications
- ✅ Production deployment

## Next Steps

1. **Customize Branding**
   - Update colors in `tailwind.config.js`
   - Change fonts in `app/globals.css`
   - Add your logo in `public/`

2. **Add Features**
   - Implement IPFS for credentials
   - Add dispute resolution
   - Build verification bot
   - Add analytics

3. **Marketing**
   - Share on Twitter
   - List on Base ecosystem
   - Get users!

4. **Monetize**
   - You earn 10% on all transactions
   - Plus 5 USDC listing fees
   - Plus 5 USDC purchase fees

---

## Support

Need help? 

- 📖 Read the docs
- 🐛 Open GitHub issue  
- 💬 Ask in Base Discord
- 📧 Email support

---

**Congratulations! You're now running a Web3 marketplace! 🚀**
