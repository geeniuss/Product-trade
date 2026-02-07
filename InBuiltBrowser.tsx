'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { X, RefreshCw, ArrowLeft, ArrowRight, ExternalLink } from 'lucide-react';
import { useStore } from '@/lib/store';
import { useState } from 'react';

export function InBuiltBrowser() {
  const { isBrowserOpen, browserUrl, closeBrowser } = useStore();
  const [loading, setLoading] = useState(false);
  
  if (!isBrowserOpen) return null;
  
  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4"
        onClick={closeBrowser}
      >
        <motion.div
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0.9, opacity: 0 }}
          onClick={(e) => e.stopPropagation()}
          className="w-full max-w-6xl h-[90vh] glass rounded-xl overflow-hidden flex flex-col"
        >
          {/* Browser Header */}
          <div className="flex items-center justify-between p-4 border-b border-[var(--border)]">
            <div className="flex items-center space-x-2">
              <button className="p-2 hover:bg-[var(--card-hover)] rounded-lg transition-colors">
                <ArrowLeft className="w-4 h-4" />
              </button>
              <button className="p-2 hover:bg-[var(--card-hover)] rounded-lg transition-colors">
                <ArrowRight className="w-4 h-4" />
              </button>
              <button
                onClick={() => setLoading(true)}
                className="p-2 hover:bg-[var(--card-hover)] rounded-lg transition-colors"
              >
                <RefreshCw className={`w-4 h-4 ${loading ? 'animate-spin' : ''}`} />
              </button>
            </div>
            
            <div className="flex-1 mx-4">
              <div className="flex items-center space-x-2 px-4 py-2 bg-[var(--card)] rounded-lg">
                <span className="text-sm text-[var(--muted)] truncate flex-1">
                  {browserUrl}
                </span>
                <a
                  href={browserUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-1 hover:text-primary-500 transition-colors"
                >
                  <ExternalLink className="w-4 h-4" />
                </a>
              </div>
            </div>
            
            <button
              onClick={closeBrowser}
              className="p-2 hover:bg-[var(--card-hover)] rounded-lg transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
          
          {/* Browser Content */}
          <div className="flex-1 bg-white">
            <iframe
              src={browserUrl}
              className="w-full h-full"
              onLoad={() => setLoading(false)}
              sandbox="allow-same-origin allow-scripts allow-popups allow-forms"
            />
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}
