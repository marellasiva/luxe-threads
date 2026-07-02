import '@/styles/globals.css';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import CartDrawer from '@/components/cart/CartDrawer';
import AnnouncementBar from '@/components/layout/AnnouncementBar';
import { ToastProvider } from '@/lib/ToastContext';

export const metadata = {
  title: {
    default: 'LUXE THREADS | Premium Fashion Store',
    template: '%s | LUXE THREADS',
  },
  description:
    'Discover premium men\'s and women\'s fashion at LUXE THREADS. Shop curated collections of shirts, dresses, blazers, and accessories with free shipping on orders over ₹999.',
  keywords: ['fashion', 'clothing', 'men', 'women', 'online store', 'premium fashion', 'India'],
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <ToastProvider>
          <AnnouncementBar />
          <Header />
          <main>{children}</main>
          <CartDrawer />
          <Footer />
        </ToastProvider>
      </body>
    </html>
  );
}
