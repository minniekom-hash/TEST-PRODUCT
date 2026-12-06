import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import { CartProvider } from '@/context/CartContext';
import { ToastProvider } from '@/components/ToastContainer';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import Loader from '@/components/Loader';
import FloatingShapes from '@/components/FloatingShapes';
import CoconutParticles from '@/components/CoconutParticles';
import ViewportToggle from '@/components/ViewportToggle';

const inter = Inter({ subsets: ['latin'], variable: '--font-inter' });

export const metadata: Metadata = {
  title: 'MUJA Products | Relax Refresh Renew Life',
  description: 'Premium coconut-based snacks from Thailand - Crispy Coconut Rolls, Coconut Chips, Kunna Coconut Cups & Waffles. Natural, healthy, delicious.',
  keywords: ['coconut snacks', 'Thai snacks', 'healthy snacks', 'crispy coconut rolls', 'kunna coconut', 'coconut chips'],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="th" className={inter.variable}>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      </head>
      <body className="min-h-screen">
        <CartProvider>
          <ToastProvider>
            <Loader />
            <FloatingShapes />
            <CoconutParticles />
            <Header />
            <main id="main">{children}</main>
            <Footer />
            <ViewportToggle />
          </ToastProvider>
        </CartProvider>
      </body>
    </html>
  );
}