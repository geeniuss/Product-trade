'use client';

import { motion } from 'framer-motion';
import { ExternalLink, Star, Bookmark, BookmarkCheck, Clock } from 'lucide-react';
import { Product, useStore } from '@/lib/store';
import { formatDistanceToNow } from 'date-fns';
import { useState } from 'react';

interface ProductCardProps {
  product: Product;
  onBuy?: () => void;
}

export function ProductCard({ product, onBuy }: ProductCardProps) {
  const watchlist = useStore((state) => state.watchlist);
  const addToWatchlist = useStore((state) => state.addToWatchlist);
  const removeFromWatchlist = useStore((state) => state.removeFromWatchlist);
  const openBrowser = useStore((state) => state.openBrowser);
  
  const isWatchlisted = watchlist.includes(product.tokenId);
  const [isHovered, setIsHovered] = useState(false);
  
  const toggleWatchlist = () => {
    if (isWatchlisted) {
      removeFromWatchlist(product.tokenId);
    } else {
      addToWatchlist(product.tokenId);
    }
  };
  
  const expiryDate = new Date(product.listingExpiry * 1000);
  const timeLeft = formatDistanceToNow(expiryDate, { addSuffix: true });
  
  return (
    <motion.div
      whileHover={{ y: -4 }}
      onHoverStart={() => setIsHovered(true)}
      onHoverEnd={() => setIsHovered(false)}
      className="glass rounded-xl overflow-hidden transition-all hover:glow"
    >
      {/* Product Header */}
      <div className="p-6 pb-4">
        <div className="flex justify-between items-start mb-3">
          <div className="flex-1">
            <h3 className="font-display text-lg font-semibold mb-1">
              {product.name || `Product #${product.tokenId}`}
            </h3>
            <p className="text-sm text-[var(--muted)]">
              {product.category || 'Web/Mobile App'}
            </p>
          </div>
          <motion.button
            whileTap={{ scale: 0.9 }}
            onClick={toggleWatchlist}
            className="p-2 rounded-lg hover:bg-[var(--card-hover)] transition-colors"
          >
            {isWatchlisted ? (
              <BookmarkCheck className="w-5 h-5 text-primary-500" />
            ) : (
              <Bookmark className="w-5 h-5 text-[var(--muted)]" />
            )}
          </motion.button>
        </div>
        
        {/* Rating */}
        <div className="flex items-center space-x-1 mb-4">
          <Star className="w-4 h-4 fill-primary-500 text-primary-500" />
          <span className="text-sm font-medium">{product.rating || 4.5}</span>
          <span className="text-sm text-[var(--muted)]">
            ({product.reviews?.length || 0} reviews)
          </span>
        </div>
        
        {/* Description */}
        <p className="text-sm text-[var(--muted)] line-clamp-2 mb-4">
          {product.description}
        </p>
        
        {/* Product URL */}
        <button
          onClick={() => openBrowser(product.productUrl)}
          className="flex items-center space-x-2 text-sm text-primary-500 hover:text-primary-400 transition-colors"
        >
          <ExternalLink className="w-4 h-4" />
          <span>View Demo</span>
        </button>
      </div>
      
      {/* Divider */}
      <div className="border-t border-[var(--border)]" />
      
      {/* Product Footer */}
      <div className="p-6 pt-4">
        <div className="flex justify-between items-center mb-4">
          <div>
            <p className="text-xs text-[var(--muted)] mb-1">Price</p>
            <p className="font-display text-2xl font-bold gradient-text">
              ${(parseFloat(product.price) / 1e6).toFixed(2)}
            </p>
          </div>
          <div className="text-right">
            <p className="text-xs text-[var(--muted)] mb-1">Expires</p>
            <div className="flex items-center space-x-1 text-sm">
              <Clock className="w-3 h-3" />
              <span>{timeLeft}</span>
            </div>
          </div>
        </div>
        
        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          onClick={onBuy}
          className="w-full py-3 bg-primary-500 hover:bg-primary-600 text-white font-semibold rounded-lg transition-colors"
        >
          Buy Now
        </motion.button>
      </div>
    </motion.div>
  );
}
