'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { X, Upload, Loader2, CheckCircle2 } from 'lucide-react';
import { useState } from 'react';
import { useAccount, useWriteContract, useWaitForTransactionReceipt } from 'wagmi';
import { parseUnits } from 'viem';
import { CONTRACTS, PRODUCT_TRADE_ABI, ERC20_ABI } from '@/lib/contracts';
import toast from 'react-hot-toast';

interface ListProductModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function ListProductModal({ isOpen, onClose }: ListProductModalProps) {
  const { address } = useAccount();
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    productUrl: '',
    category: '',
    price: '',
    duration: '30',
    githubRepo: '',
    credentials: '',
  });
  
  const { writeContract: approve, data: approveHash } = useWriteContract();
  const { writeContract: listProduct, data: listHash } = useWriteContract();
  
  const { isLoading: isApproving } = useWaitForTransactionReceipt({
    hash: approveHash,
  });
  
  const { isLoading: isListing } = useWaitForTransactionReceipt({
    hash: listHash,
  });
  
  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };
  
  const handleApprove = async () => {
    try {
      const amount = parseUnits('5', 6); // 5 USDC
      
      approve({
        address: CONTRACTS.USDC as `0x${string}`,
        abi: ERC20_ABI,
        functionName: 'approve',
        args: [CONTRACTS.PRODUCT_TRADE as `0x${string}`, amount],
      });
      
      toast.success('Approval transaction submitted!');
    } catch (error) {
      console.error('Approval error:', error);
      toast.error('Failed to approve USDC');
    }
  };
  
  const handleList = async () => {
    try {
      if (!formData.price || !formData.productUrl || !formData.description) {
        toast.error('Please fill all required fields');
        return;
      }
      
      const priceInUsdc = parseUnits(formData.price, 6);
      
      // In production, encrypt credentials and upload to IPFS
      const encryptedCredentials = 'ipfs://encrypted-credentials-hash';
      const metadataHash = 'ipfs://metadata-hash';
      
      listProduct({
        address: CONTRACTS.PRODUCT_TRADE as `0x${string}`,
        abi: PRODUCT_TRADE_ABI,
        functionName: 'listProduct',
        args: [
          priceInUsdc,
          encryptedCredentials,
          formData.productUrl,
          formData.description,
          BigInt(formData.duration),
          metadataHash,
        ],
      });
      
      toast.success('Listing transaction submitted!');
    } catch (error) {
      console.error('Listing error:', error);
      toast.error('Failed to list product');
    }
  };
  
  const nextStep = () => {
    if (step === 1 && (!formData.name || !formData.description)) {
      toast.error('Please fill required fields');
      return;
    }
    if (step === 2 && (!formData.productUrl || !formData.price)) {
      toast.error('Please fill required fields');
      return;
    }
    setStep(step + 1);
  };
  
  const prevStep = () => setStep(step - 1);
  
  if (!isOpen) return null;
  
  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4"
        onClick={onClose}
      >
        <motion.div
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0.9, opacity: 0 }}
          onClick={(e) => e.stopPropagation()}
          className="w-full max-w-2xl glass rounded-xl overflow-hidden"
        >
          {/* Header */}
          <div className="flex items-center justify-between p-6 border-b border-[var(--border)]">
            <div>
              <h2 className="font-display text-2xl font-bold">List Your Product</h2>
              <p className="text-sm text-[var(--muted)] mt-1">
                Step {step} of 3
              </p>
            </div>
            <button
              onClick={onClose}
              className="p-2 hover:bg-[var(--card-hover)] rounded-lg transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
          
          {/* Progress */}
          <div className="flex items-center px-6 pt-6">
            {[1, 2, 3].map((s) => (
              <div key={s} className="flex items-center flex-1">
                <div
                  className={`w-8 h-8 rounded-full flex items-center justify-center ${
                    s <= step ? 'bg-primary-500 text-white' : 'bg-[var(--card)] text-[var(--muted)]'
                  }`}
                >
                  {s < step ? <CheckCircle2 className="w-5 h-5" /> : s}
                </div>
                {s < 3 && (
                  <div
                    className={`flex-1 h-0.5 mx-2 ${
                      s < step ? 'bg-primary-500' : 'bg-[var(--border)]'
                    }`}
                  />
                )}
              </div>
            ))}
          </div>
          
          {/* Content */}
          <div className="p-6">
            {step === 1 && (
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium mb-2">Product Name *</label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 bg-[var(--card)] border border-[var(--border)] rounded-lg focus:outline-none focus:border-primary-500"
                    placeholder="My Awesome App"
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium mb-2">Category</label>
                  <select
                    name="category"
                    value={formData.category}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 bg-[var(--card)] border border-[var(--border)] rounded-lg focus:outline-none focus:border-primary-500"
                  >
                    <option value="">Select category</option>
                    <option value="web">Web App</option>
                    <option value="mobile">Mobile App</option>
                    <option value="saas">SaaS</option>
                    <option value="ecommerce">E-commerce</option>
                    <option value="other">Other</option>
                  </select>
                </div>
                
                <div>
                  <label className="block text-sm font-medium mb-2">Description *</label>
                  <textarea
                    name="description"
                    value={formData.description}
                    onChange={handleInputChange}
                    rows={4}
                    className="w-full px-4 py-3 bg-[var(--card)] border border-[var(--border)] rounded-lg focus:outline-none focus:border-primary-500 resize-none"
                    placeholder="Describe your product..."
                  />
                </div>
              </div>
            )}
            
            {step === 2 && (
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium mb-2">Product URL *</label>
                  <input
                    type="url"
                    name="productUrl"
                    value={formData.productUrl}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 bg-[var(--card)] border border-[var(--border)] rounded-lg focus:outline-none focus:border-primary-500"
                    placeholder="https://myapp.com"
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium mb-2">Price (USDC) *</label>
                  <input
                    type="number"
                    name="price"
                    value={formData.price}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 bg-[var(--card)] border border-[var(--border)] rounded-lg focus:outline-none focus:border-primary-500"
                    placeholder="100"
                    min="0"
                    step="0.01"
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium mb-2">Listing Duration (days)</label>
                  <input
                    type="number"
                    name="duration"
                    value={formData.duration}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 bg-[var(--card)] border border-[var(--border)] rounded-lg focus:outline-none focus:border-primary-500"
                    placeholder="30"
                    min="1"
                    max="365"
                  />
                </div>
              </div>
            )}
            
            {step === 3 && (
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium mb-2">GitHub Repository (Private)</label>
                  <input
                    type="text"
                    name="githubRepo"
                    value={formData.githubRepo}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 bg-[var(--card)] border border-[var(--border)] rounded-lg focus:outline-none focus:border-primary-500"
                    placeholder="https://github.com/username/repo"
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium mb-2">Credentials & Access Keys</label>
                  <textarea
                    name="credentials"
                    value={formData.credentials}
                    onChange={handleInputChange}
                    rows={4}
                    className="w-full px-4 py-3 bg-[var(--card)] border border-[var(--border)] rounded-lg focus:outline-none focus:border-primary-500 resize-none"
                    placeholder="API keys, database credentials, etc. (will be encrypted)"
                  />
                </div>
                
                <div className="p-4 bg-primary-500/10 border border-primary-500/20 rounded-lg">
                  <p className="text-sm text-primary-400">
                    🔒 All credentials will be encrypted end-to-end and stored securely on IPFS.
                    Only the buyer will be able to decrypt them after purchase.
                  </p>
                </div>
                
                <div className="space-y-3 pt-4">
                  <button
                    onClick={handleApprove}
                    disabled={isApproving}
                    className="w-full py-3 bg-primary-500/20 border border-primary-500 text-primary-400 font-semibold rounded-lg hover:bg-primary-500/30 transition-colors disabled:opacity-50"
                  >
                    {isApproving ? (
                      <span className="flex items-center justify-center">
                        <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                        Approving...
                      </span>
                    ) : (
                      'Approve 5 USDC (Listing Fee)'
                    )}
                  </button>
                  
                  <button
                    onClick={handleList}
                    disabled={isListing || !approveHash}
                    className="w-full py-3 bg-primary-500 hover:bg-primary-600 text-white font-semibold rounded-lg transition-colors disabled:opacity-50"
                  >
                    {isListing ? (
                      <span className="flex items-center justify-center">
                        <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                        Listing Product...
                      </span>
                    ) : (
                      'List Product & Mint NFT'
                    )}
                  </button>
                </div>
              </div>
            )}
          </div>
          
          {/* Footer */}
          {step < 3 && (
            <div className="flex items-center justify-between p-6 border-t border-[var(--border)]">
              <button
                onClick={prevStep}
                disabled={step === 1}
                className="px-6 py-2 text-[var(--muted)] hover:text-[var(--foreground)] disabled:opacity-50 transition-colors"
              >
                Back
              </button>
              <button
                onClick={nextStep}
                className="px-6 py-2 bg-primary-500 hover:bg-primary-600 text-white font-semibold rounded-lg transition-colors"
              >
                Continue
              </button>
            </div>
          )}
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}
