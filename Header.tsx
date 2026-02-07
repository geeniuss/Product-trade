'use client';

import { ConnectButton } from '@rainbow-me/rainbowkit';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Bell, ShoppingBag, User, MessageSquare, Search } from 'lucide-react';
import { useStore } from '@/lib/store';
import { motion } from 'framer-motion';

export function Header() {
  const pathname = usePathname();
  const notifications = useStore((state) => state.notifications);
  const messages = useStore((state) => state.messages);
  
  const unreadNotifications = notifications.filter(n => !n.read).length;
  const unreadMessages = messages.filter(m => !m.read).length;
  
  const navItems = [
    { href: '/', label: 'Marketplace', icon: ShoppingBag },
    { href: '/dashboard', label: 'Dashboard', icon: User },
    { href: '/messages', label: 'Messages', icon: MessageSquare, badge: unreadMessages },
    { href: '/notifications', label: 'Notifications', icon: Bell, badge: unreadNotifications },
  ];
  
  return (
    <header className="sticky top-0 z-50 glass border-b border-[var(--border)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center space-x-2">
            <motion.div
              whileHover={{ rotate: 180 }}
              transition={{ duration: 0.3 }}
              className="w-8 h-8 bg-gradient-to-br from-primary-400 to-primary-600 rounded-lg flex items-center justify-center"
            >
              <ShoppingBag className="w-5 h-5 text-white" />
            </motion.div>
            <span className="font-display text-xl font-bold gradient-text">
              Product Trade
            </span>
          </Link>
          
          {/* Navigation */}
          <nav className="hidden md:flex items-center space-x-1">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = pathname === item.href;
              
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`relative px-4 py-2 rounded-lg transition-all ${
                    isActive
                      ? 'bg-primary-500/10 text-primary-500'
                      : 'text-[var(--muted)] hover:text-[var(--foreground)] hover:bg-[var(--card)]'
                  }`}
                >
                  <div className="flex items-center space-x-2">
                    <Icon className="w-4 h-4" />
                    <span className="text-sm font-medium">{item.label}</span>
                    {item.badge && item.badge > 0 && (
                      <span className="absolute -top-1 -right-1 bg-primary-500 text-white text-xs font-bold rounded-full w-5 h-5 flex items-center justify-center">
                        {item.badge}
                      </span>
                    )}
                  </div>
                </Link>
              );
            })}
          </nav>
          
          {/* Wallet Connect */}
          <div className="flex items-center space-x-4">
            <ConnectButton />
          </div>
        </div>
      </div>
    </header>
  );
}
