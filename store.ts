import { create } from 'zustand';

export interface Product {
  tokenId: number;
  seller: string;
  price: string;
  encryptedCredentials: string;
  productUrl: string;
  description: string;
  listingExpiry: number;
  isActive: boolean;
  metadataHash: string;
  name?: string;
  category?: string;
  rating?: number;
  reviews?: Review[];
}

export interface Review {
  id: string;
  productId: number;
  reviewer: string;
  rating: number;
  comment: string;
  timestamp: number;
}

export interface Notification {
  id: string;
  type: 'purchase' | 'sale' | 'review' | 'message' | 'system';
  title: string;
  message: string;
  timestamp: number;
  read: boolean;
  link?: string;
}

export interface Message {
  id: string;
  from: string;
  to: string;
  content: string;
  timestamp: number;
  read: boolean;
}

interface AppState {
  // Products
  products: Product[];
  setProducts: (products: Product[]) => void;
  addProduct: (product: Product) => void;
  
  // Watchlist
  watchlist: number[];
  addToWatchlist: (tokenId: number) => void;
  removeFromWatchlist: (tokenId: number) => void;
  
  // Notifications
  notifications: Notification[];
  addNotification: (notification: Omit<Notification, 'id' | 'timestamp' | 'read'>) => void;
  markNotificationRead: (id: string) => void;
  clearNotifications: () => void;
  
  // Messages
  messages: Message[];
  addMessage: (message: Omit<Message, 'id' | 'timestamp' | 'read'>) => void;
  markMessageRead: (id: string) => void;
  
  // Reviews
  reviews: Review[];
  addReview: (review: Omit<Review, 'id' | 'timestamp'>) => void;
  
  // UI State
  isBrowserOpen: boolean;
  browserUrl: string;
  setBrowserUrl: (url: string) => void;
  openBrowser: (url: string) => void;
  closeBrowser: () => void;
}

export const useStore = create<AppState>((set) => ({
  // Products
  products: [],
  setProducts: (products) => set({ products }),
  addProduct: (product) => set((state) => ({ products: [...state.products, product] })),
  
  // Watchlist
  watchlist: [],
  addToWatchlist: (tokenId) => set((state) => ({
    watchlist: [...new Set([...state.watchlist, tokenId])]
  })),
  removeFromWatchlist: (tokenId) => set((state) => ({
    watchlist: state.watchlist.filter(id => id !== tokenId)
  })),
  
  // Notifications
  notifications: [],
  addNotification: (notification) => set((state) => ({
    notifications: [{
      ...notification,
      id: Math.random().toString(36).substr(2, 9),
      timestamp: Date.now(),
      read: false
    }, ...state.notifications]
  })),
  markNotificationRead: (id) => set((state) => ({
    notifications: state.notifications.map(n =>
      n.id === id ? { ...n, read: true } : n
    )
  })),
  clearNotifications: () => set({ notifications: [] }),
  
  // Messages
  messages: [],
  addMessage: (message) => set((state) => ({
    messages: [{
      ...message,
      id: Math.random().toString(36).substr(2, 9),
      timestamp: Date.now(),
      read: false
    }, ...state.messages]
  })),
  markMessageRead: (id) => set((state) => ({
    messages: state.messages.map(m =>
      m.id === id ? { ...m, read: true } : m
    )
  })),
  
  // Reviews
  reviews: [],
  addReview: (review) => set((state) => ({
    reviews: [{
      ...review,
      id: Math.random().toString(36).substr(2, 9),
      timestamp: Date.now()
    }, ...state.reviews]
  })),
  
  // UI State
  isBrowserOpen: false,
  browserUrl: '',
  setBrowserUrl: (url) => set({ browserUrl: url }),
  openBrowser: (url) => set({ isBrowserOpen: true, browserUrl: url }),
  closeBrowser: () => set({ isBrowserOpen: false, browserUrl: '' }),
}));
