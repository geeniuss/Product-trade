# Product Trade 🚀

**Your Gateway to Trade Apps** - A decentralized marketplace for buying and selling web and mobile applications built on Base Network.

![Product Trade](https://img.shields.io/badge/Built%20on-Base-blue)
![License](https://img.shields.io/badge/license-MIT-green)

## Features ✨

### Core Features
- 🛍️ **Marketplace** - Browse and purchase apps with USDC
- 📊 **User Dashboard** - Manage your listings and purchases
- 🔖 **Watchlist** - Bookmark products you're interested in
- ⭐ **Rating & Review System** - Rate products and sellers
- 🔔 **Notifications** - Stay updated on all activities
- 💬 **End-to-End Chat** - Message sellers directly
- 🌐 **In-Built Browser** - Preview products before buying
- 🔒 **Secure Trading** - Blockchain-powered escrow system

### Trading Model
**For Sellers:**
1. Upload encrypted credentials (GitHub repo, API keys, etc.)
2. Set price and listing duration
3. Pay 5 USDC minting fee
4. Receive NFT proof of listing
5. Get paid after 1-hour buyer verification period

**For Buyers:**
1. Browse marketplace and preview products
2. Purchase with USDC (10% platform fee)
3. Receive encrypted credentials instantly
4. 1-hour window to verify and gain control
5. Seller receives payment after lockup period
6. Receive NFT proof of purchase

## Tech Stack 🛠️

- **Frontend**: Next.js 14, React, TypeScript
- **Styling**: Tailwind CSS, Framer Motion
- **Web3**: Wagmi, RainbowKit, Viem
- **Blockchain**: Base Network (Ethereum L2)
- **Smart Contracts**: Solidity, OpenZeppelin
- **State Management**: Zustand
- **Payments**: USDC (ERC-20)

## Prerequisites 📋

- Node.js 18+ installed
- MetaMask or compatible Web3 wallet
- USDC on Base Network for testing
- WalletConnect Project ID (get from [cloud.walletconnect.com](https://cloud.walletconnect.com))

## Installation 🔧

### 1. Clone the Repository

```bash
git clone https://github.com/yourusername/product-trade.git
cd product-trade
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Configure Environment

Create a `.env.local` file in the root directory:

```env
# WalletConnect
NEXT_PUBLIC_WALLETCONNECT_PROJECT_ID=your_project_id_here

# Contracts (update after deployment)
NEXT_PUBLIC_PRODUCT_TRADE_CONTRACT=0x0000000000000000000000000000000000000000
NEXT_PUBLIC_USDC_CONTRACT=0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913
NEXT_PUBLIC_FEE_COLLECTOR=your_address_here
```

### 4. Update Contract Configuration

After deploying the smart contract, update the addresses in `lib/contracts.ts`:

```typescript
export const CONTRACTS = {
  PRODUCT_TRADE: 'YOUR_DEPLOYED_CONTRACT_ADDRESS',
  USDC: '0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913', // USDC on Base
  FEE_COLLECTOR: 'YOUR_FEE_COLLECTOR_ADDRESS',
};
```

### 5. Run Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Smart Contract Deployment 📜

### 1. Install Hardhat (if not installed)

```bash
npm install --save-dev hardhat @nomicfoundation/hardhat-toolbox
```

### 2. Deploy to Base Network

```bash
# Using Hardhat
npx hardhat run scripts/deploy.js --network base

# Or use Remix IDE
# 1. Go to remix.ethereum.org
# 2. Upload contracts/ProductTrade.sol
# 3. Compile with Solidity 0.8.20
# 4. Deploy to Base network via Injected Provider
```

### Constructor Parameters:
- `_usdcToken`: `0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913` (USDC on Base)
- `_feeCollector`: Your address to collect fees

### 3. Verify Contract (Optional)

```bash
npx hardhat verify --network base DEPLOYED_CONTRACT_ADDRESS "0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913" "YOUR_FEE_COLLECTOR_ADDRESS"
```

## Build for Production 🏗️

```bash
npm run build
```

## Deploy to Vercel 🌐

### Option 1: Via Vercel CLI

```bash
npm i -g vercel
vercel
```

### Option 2: Via GitHub Integration

1. Push code to GitHub
2. Go to [vercel.com](https://vercel.com)
3. Import your repository
4. Add environment variables
5. Deploy!

### Environment Variables on Vercel

Add these in Vercel Dashboard → Settings → Environment Variables:

```
NEXT_PUBLIC_WALLETCONNECT_PROJECT_ID=your_project_id
NEXT_PUBLIC_PRODUCT_TRADE_CONTRACT=your_contract_address
NEXT_PUBLIC_USDC_CONTRACT=0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913
NEXT_PUBLIC_FEE_COLLECTOR=your_fee_collector_address
```

## Project Structure 📁

```
product-trade/
├── app/                      # Next.js app directory
│   ├── page.tsx             # Marketplace homepage
│   ├── dashboard/           # User dashboard
│   ├── messages/            # Chat system
│   ├── notifications/       # Notifications
│   ├── layout.tsx           # Root layout
│   └── globals.css          # Global styles
├── components/              # React components
│   ├── Header.tsx          # Navigation header
│   ├── ProductCard.tsx     # Product display card
│   ├── InBuiltBrowser.tsx  # URL preview browser
│   ├── ListProductModal.tsx # Product listing form
│   └── Web3Provider.tsx    # Web3 configuration
├── contracts/               # Smart contracts
│   └── ProductTrade.sol    # Main marketplace contract
├── lib/                     # Utilities
│   ├── contracts.ts        # Contract ABIs & addresses
│   └── store.ts            # Zustand state management
├── public/                  # Static assets
├── package.json            # Dependencies
└── README.md               # This file
```

## Usage Guide 📖

### For Sellers

1. **Connect Wallet** - Click "Connect Wallet" in the header
2. **List Product** - Click "List Your Product" button
3. **Fill Details** - Enter product information, pricing, credentials
4. **Approve USDC** - Approve 5 USDC for listing fee
5. **Complete Listing** - Mint NFT and list product
6. **Manage Listings** - View in Dashboard → My Listings

### For Buyers

1. **Browse Marketplace** - Explore available products
2. **Preview Product** - Click "View Demo" to preview in built-in browser
3. **Add to Watchlist** - Bookmark products for later
4. **Purchase** - Click "Buy Now" and confirm transaction
5. **Verify Product** - Use 1-hour window to verify credentials
6. **Complete** - Seller receives payment after verification period

## Security Features 🔐

- ✅ End-to-end encryption for credentials
- ✅ NFT proof of ownership for buyers and sellers
- ✅ 1-hour escrow lockup period
- ✅ Smart contract-based secure payments
- ✅ Automated credential bot verification
- ✅ Non-custodial - you control your funds
- ✅ Transparent on-chain transactions

## Smart Contract Functions

### Core Functions

- `listProduct()` - List a new product for sale
- `purchaseProduct()` - Buy a listed product
- `releaseEscrow()` - Release funds to seller after lockup
- `delistProduct()` - Remove your listing
- `getActiveProducts()` - Get all active listings
- `getUserListings()` - Get user's listings
- `getUserPurchases()` - Get user's purchases

### Fees

- **Listing Fee**: 5 USDC (paid by seller)
- **Purchase Fee**: 10% of product price + 5 USDC NFT fee
- **Escrow Lockup**: 1 hour

## Troubleshooting 🔧

### Common Issues

**Wallet won't connect**
- Ensure you're on Base Network
- Check MetaMask is unlocked
- Clear browser cache

**Transaction fails**
- Check USDC balance
- Ensure sufficient gas (ETH on Base)
- Verify contract addresses

**Products not loading**
- Check contract is deployed
- Verify RPC connection
- Check browser console for errors

## Roadmap 🗺️

- [ ] IPFS integration for credential storage
- [ ] Advanced credential verification bot
- [ ] Dispute resolution system
- [ ] Multi-chain support
- [ ] Mobile app (React Native)
- [ ] Advanced analytics dashboard
- [ ] Automated testing suite

## Contributing 🤝

Contributions are welcome! Please feel free to submit a Pull Request.

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## License 📄

This project is licensed under the MIT License.

## Support 💬

For support, email support@producttrade.io or join our Discord community.

## Acknowledgments 🙏

- Built on Base Network by Coinbase
- Powered by RainbowKit & Wagmi
- UI inspired by modern web3 applications
- OpenZeppelin for secure smart contracts

---

**Built with ❤️ for the Web3 community**
