import { useState, useCallback } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { useLenis } from '@/hooks/useLenis';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import Preloader from '@/components/Preloader';
import HomePage from '@/pages/HomePage';
import MarketplacePage from '@/pages/MarketplacePage';
import AccountDetailPage from '@/pages/AccountDetailPage';
import SellerHubPage from '@/pages/SellerHubPage';
import BlogPage from '@/pages/BlogPage';
import BlogPostPage from '@/pages/BlogPostPage';
import { Toaster } from '@/components/ui/sonner';

function App() {
  const [preloaderDone, setPreloaderDone] = useState(false);
  useLenis();

  const handlePreloaderComplete = useCallback(() => {
    setPreloaderDone(true);
  }, []);

  return (
    <BrowserRouter>
      <Preloader onComplete={handlePreloaderComplete} />
      <Navbar />
      <Routes>
        <Route path="/" element={<HomePage preloaderDone={preloaderDone} />} />
        <Route path="/marketplace" element={<MarketplacePage />} />
        <Route path="/account/:id" element={<AccountDetailPage />} />
        <Route path="/seller-hub" element={<SellerHubPage />} />
        <Route path="/blog" element={<BlogPage />} />
        <Route path="/blog/:id" element={<BlogPostPage />} />
      </Routes>
      <Footer />
      <Toaster position="bottom-right" />
    </BrowserRouter>
  );
}

export default App;
