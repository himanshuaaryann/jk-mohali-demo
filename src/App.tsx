import { useState, useEffect } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';

import LoadingScreen from './components/LoadingScreen';
import Navbar from './components/Navbar';
import NoticeBar from './components/NoticeBar';
import Footer from './components/Footer';
import FloatingButtons from './components/FloatingButtons';

import HomePage from './pages/HomePage';
import PropertiesPage from './pages/PropertiesPage';
import PropertyDetailPage from './pages/PropertyDetailPage';
import AboutPage from './pages/AboutPage';
import ServicesPage from './pages/ServicesPage';
import EMIPage from './pages/EMIPage';
import ContactPage from './pages/ContactPage';

function PageWrapper({ children }: { children: React.ReactNode }) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.3 }}
    >
      {children}
    </motion.div>
  );
}

export default function App() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Ensure body doesn't scroll during loading
    if (loading) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => { document.body.style.overflow = ''; };
  }, [loading]);

  useEffect(() => {
    // Arena Blocking Protection - Prevent injection of Arena elements
    const blockArenaInjection = () => {
      // Remove any Arena elements that might be injected
      const removeArenaElements = () => {
        document.querySelectorAll('[class*="arena"], [id*="arena"], iframe[src*="arena"]').forEach(el => {
          try {
            el.remove();
          } catch (e) {
            console.log('Failed to remove Arena element:', e);
          }
        });
      };

      // Run cleanup immediately
      removeArenaElements();

      // Monitor for new Arena injections
      const observer = new MutationObserver(() => {
        removeArenaElements();
      });

      observer.observe(document.documentElement, {
        childList: true,
        subtree: true,
        attributes: true,
        attributeFilter: ['class', 'id', 'src', 'data-arena'],
      });

      // Cleanup on unmount
      return () => observer.disconnect();
    };

    blockArenaInjection();
  }, []);

  return (
    <BrowserRouter>
      <AnimatePresence mode="wait">
        {loading ? (
          <LoadingScreen key="loading" onComplete={() => setLoading(false)} />
        ) : (
          <motion.div
            key="app"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5 }}
            className="min-h-screen"
          >
            <NoticeBar />
            <Navbar />
            <main className="pt-[88px] md:pt-[96px]">
              <Routes>
                <Route path="/" element={<PageWrapper><HomePage /></PageWrapper>} />
                <Route path="/properties" element={<PageWrapper><PropertiesPage /></PageWrapper>} />
                <Route path="/properties/:id" element={<PageWrapper><PropertyDetailPage /></PageWrapper>} />
                <Route path="/about" element={<PageWrapper><AboutPage /></PageWrapper>} />
                <Route path="/services" element={<PageWrapper><ServicesPage /></PageWrapper>} />
                <Route path="/emi-calculator" element={<PageWrapper><EMIPage /></PageWrapper>} />
                <Route path="/contact" element={<PageWrapper><ContactPage /></PageWrapper>} />
                {/* 404 */}
                <Route path="*" element={
                  <PageWrapper>
                    <div className="min-h-screen section-dark flex items-center justify-center pt-24">
                      <div className="text-center">
                        <div className="text-8xl font-bold text-gold-gradient mb-4" style={{ fontFamily: 'Playfair Display, serif' }}>404</div>
                        <h2 className="text-2xl font-bold text-white mb-4">Page Not Found</h2>
                        <p className="text-white/50 mb-8">The page you're looking for doesn't exist.</p>
                        <a href="/" className="btn-gold px-8 py-4 rounded-xl font-bold">Back to Home</a>
                      </div>
                    </div>
                  </PageWrapper>
                } />
              </Routes>
            </main>
            <Footer />
            <FloatingButtons />
          </motion.div>
        )}
      </AnimatePresence>
    </BrowserRouter>
  );
}
