#!/bin/bash

echo "🚀 Product Trade - Automated Setup"
echo "=================================="
echo ""

# Colors for output
GREEN='\033[0;32m'
BLUE='\033[0;34m'
RED='\033[0;31m'
NC='\033[0m' # No Color

# Check if Node.js is installed
if ! command -v node &> /dev/null; then
    echo -e "${RED}❌ Node.js is not installed. Please install Node.js 18+ first.${NC}"
    exit 1
fi

echo -e "${GREEN}✓ Node.js found: $(node --version)${NC}"

# Check if npm is installed
if ! command -v npm &> /dev/null; then
    echo -e "${RED}❌ npm is not installed.${NC}"
    exit 1
fi

echo -e "${GREEN}✓ npm found: $(npm --version)${NC}"
echo ""

# Install dependencies
echo -e "${BLUE}📦 Installing dependencies...${NC}"
npm install

if [ $? -eq 0 ]; then
    echo -e "${GREEN}✓ Dependencies installed successfully${NC}"
else
    echo -e "${RED}❌ Failed to install dependencies${NC}"
    exit 1
fi

echo ""

# Create .env.local if it doesn't exist
if [ ! -f .env.local ]; then
    echo -e "${BLUE}📝 Creating .env.local file...${NC}"
    cp .env.example .env.local
    echo -e "${GREEN}✓ .env.local created${NC}"
    echo -e "${BLUE}⚠️  Please update .env.local with your actual values:${NC}"
    echo "   - NEXT_PUBLIC_WALLETCONNECT_PROJECT_ID"
    echo "   - NEXT_PUBLIC_PRODUCT_TRADE_CONTRACT (after deployment)"
    echo "   - NEXT_PUBLIC_FEE_COLLECTOR"
else
    echo -e "${GREEN}✓ .env.local already exists${NC}"
fi

echo ""
echo -e "${GREEN}✅ Setup complete!${NC}"
echo ""
echo "Next steps:"
echo "1. Update .env.local with your configuration"
echo "2. Deploy smart contract (see DEPLOYMENT.md)"
echo "3. Run: npm run dev"
echo ""
echo "For detailed instructions, see:"
echo "- QUICKSTART.md - Quick setup guide"
echo "- README.md - Full documentation"
echo "- DEPLOYMENT.md - Contract deployment"
echo ""
echo -e "${GREEN}Happy trading! 🎉${NC}"
