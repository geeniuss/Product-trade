'use client';

import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Plus, Search, Filter, TrendingUp } from 'lucide-react';
import { Header } from '@/components/Header';
import { ProductCard } from '@/components/ProductCard';
import { InBuiltBrowser } from '@/components/InBuiltBrowser';
import { ListProductModal } from '@/components/ListProductModal';
import { useStore } from '@/lib/store';
import { useAccount, useReadContract } from 'wagmi';
import { CONTRACTS, PRODUCT_TRADE_ABI } from '@/lib/contracts';

export default function Home() {
  const { address } = useAccount();
  const products = useStore((state) => state.products);
  const setProducts = useStore((state) => state.setProducts);
  const [isListModalOpen, setIsListModalOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  
  // Fetch active products
  const { data: activeProducts, refetch } = useReadContract({
    address: CONTRACTS.PRODUCT_TRADE as `0x${string}`,
    abi: PRODUCT_TRADE_ABI,
    functionName: 'getActiveProducts',
  });
  
  useEffect(() => {
    if (activeProducts) {
      const formattedProducts = (activeProducts as any[]).map((p, index) => ({
        tokenId: Number(p.tokenId),
        seller: p.seller,
        price: p.price.toString(),
        encryptedCredentials: p.encryptedCredentials,
        productUrl: p.productUrl,
        description: p.description,
        listingExpiry: Number(p.listingExpiry),
        isActive: p.isActive,
        metadataHash: p.metadataHash,
        name: `Product #${p.tokenId}`,
        category: 'Web App',
        rating: 4.5,
        reviews: [],
      }));
      setProducts(formattedProducts);
    }
  }, [activeProducts, setProducts]);
  
  const filteredProducts = products.filter((p) => {
    const matchesSearch = p.name?.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         p.description.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === 'all' || p.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });
  
  return (
    <div className="min-h-screen">
      <Header />
      
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Hero Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-16"
        >
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: 0.1 }}
            className="inline-block px-4 py-2 bg-primary-500/10 border border-primary-500/20 rounded-full mb-6"
          >
            <span className="text-primary-400 font-semibold text-sm flex items-center">
              <TrendingUp className="w-4 h-4 mr-2" />
              Trade Apps with Blockchain Security
            </span>
          </motion.div>
          
          <h1 className="font-display text-5xl md:text-6xl lg:text-7xl font-bold mb-6">
            <span className="gradient-text">Your Gateway to</span>
            <br />
            Trade Products
          </h1>
          
          <p className="text-xl text-[var(--muted)] max-w-2xl mx-auto mb-8">
            Buy and sell web and mobile apps with just a few clicks.
            Secure, transparent, and powered by blockchain.
          </p>
          
          {address && (
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setIsListModalOpen(true)}
              className="inline-flex items-center px-8 py-4 bg-primary-500 hover:bg-primary-600 text-white font-semibold rounded-lg transition-colors glow"
            >
              <Plus className="w-5 h-5 mr-2" />
              List Your Product
            </motion.button>
          )}
        </motion.div>
        
        {/* Search and Filters */}
        <div className="flex flex-col md:flex-row gap-4 mb-8">
          <div className="flex-1 relative">
            <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-[var(--muted)]" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search products..."
              className="w-full pl-12 pr-4 py-3 bg-[var(--card)] border border-[var(--border)] rounded-lg focus:outline-none focus:border-primary-500"
            />
          </div>
          
          <div className="flex items-center space-x-2">
            <Filter className="w-5 h-5 text-[var(--muted)]" />
            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              className="px-4 py-3 bg-[var(--card)] border border-[var(--border)] rounded-lg focus:outline-none focus:border-primary-500"
            >
              <option value="all">All Categories</option>
              <option value="Web App">Web App</option>
              <option value="Mobile App">Mobile App</option>
              <option value="SaaS">SaaS</option>
              <option value="E-commerce">E-commerce</option>
            </select>
          </div>
        </div>
        
        {/* Products Grid */}
        {filteredProducts.length === 0 ? (
          <div className="text-center py-20">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-[var(--card)] rounded-full mb-4">
              <Search className="w-8 h-8 text-[var(--muted)]" />
            </div>
            <h3 className="font-display text-xl font-semibold mb-2">No products found</h3>
            <p className="text-[var(--muted)]">
              {searchQuery ? 'Try adjusting your search' : 'Be the first to list a product!'}
            </p>
          </div>
        ) : (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {filteredProducts.map((product, index) => (
              <motion.div
                key={product.tokenId}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
              >
                <ProductCard
                  product={product}
                  onBuy={() => {
                    // TODO: Implement buy modal
                    console.log('Buy product:', product.tokenId);
                  }}
                />
              </motion.div>
            ))}
          </motion.div>
        )}
      </main>
      
      <InBuiltBrowser />
      <ListProductModal
        isOpen={isListModalOpen}
        onClose={() => setIsListModalOpen(false)}
      />
    </div>
  );
}
