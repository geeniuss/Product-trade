import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import { Web3Provider } from '@/components/Web3Provider';
import { Toaster } from 'react-hot-toast';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'Product Trade - Your Gateway to Trade Apps',
  description: 'Buy and sell web and mobile apps with blockchain security',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <Web3Provider>
          {children}
          <Toaster
            position="top-right"
            toastOptions={{
              style: {
                background: '#141414',
                color: '#fafafa',
                border: '1px solid #262626',
              },
              success: {
                iconTheme: {
                  primary: '#22c55e',
                  secondary: '#141414',
                },
              },
            }}
          />
        </Web3Provider>
      </body>
    </html>
  );
}
