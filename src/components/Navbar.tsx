import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { FiMenu, FiX, FiPhone } from 'react-icons/fi';

const navLinks = [
  { label: 'Home', href: '/' },
  { label: 'Properties', href: '/properties' },
  { label: 'About Us', href: '/about' },
  { label: 'Services', href: '/services' },
  { label: 'EMI Calculator', href: '/emi-calculator' },
  { label: 'Contact', href: '/contact' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
    window.scrollTo(0, 0);
  }, [location]);

  return (
    <>
      <motion.nav
        initial={{ y: -80 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        className={`fixed left-0 right-0 z-[90] transition-all duration-500 ${scrolled ? 'navbar-glass py-3 shadow-lg shadow-black/50 top-9 md:top-9' : 'bg-transparent py-5 top-[36px] md:top-[36px]'}`}
      >
        <div className="max-w-7xl mx-auto px-4 md:px-6 flex items-center justify-between">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-3 group">
            <div className="relative w-10 h-10 flex-shrink-0">
              <div className="w-10 h-10 rounded-lg flex items-center justify-center"
                style={{ background: 'linear-gradient(135deg, #C9A84C, #E8C97A)' }}>
                <span className="text-black font-bold text-lg" style={{ fontFamily: 'Playfair Display, serif' }}>JK</span>
              </div>
            </div>
            <div className="leading-tight">
              <div className="text-white font-bold text-lg tracking-wide" style={{ fontFamily: 'Playfair Display, serif' }}>
                JK Properties
              </div>
              <div className="text-[10px] text-yellow-500/70 tracking-[0.2em] uppercase">Since 2006</div>
            </div>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden lg:flex items-center gap-1">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                to={link.href}
                className={`px-4 py-2 text-sm font-medium rounded-lg transition-all duration-300 relative group ${
                  location.pathname === link.href
                    ? 'text-yellow-500'
                    : 'text-white/80 hover:text-white'
                }`}
              >
                {link.label}
                <span className={`absolute bottom-1 left-4 right-4 h-0.5 rounded-full bg-gradient-to-r from-yellow-500 to-yellow-300 transition-transform duration-300 ${
                  location.pathname === link.href ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'
                }`} />
              </Link>
            ))}
          </div>

          {/* CTA */}
          <div className="hidden lg:flex items-center gap-3">
            <a
              href="tel:+919914542500"
              className="flex items-center gap-2 text-sm text-yellow-500 hover:text-yellow-400 transition-colors font-medium"
            >
              <FiPhone className="w-4 h-4" />
              +91 99145 42500
            </a>
            <Link
              to="/contact"
              className="btn-gold px-5 py-2.5 rounded-lg text-sm font-bold"
            >
              Get Free Consultation
            </Link>
          </div>

          {/* Mobile toggle */}
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="lg:hidden w-10 h-10 flex items-center justify-center rounded-lg border border-yellow-500/30 text-yellow-500"
          >
            {mobileOpen ? <FiX className="w-5 h-5" /> : <FiMenu className="w-5 h-5" />}
          </button>
        </div>
      </motion.nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            className="fixed top-0 left-0 right-0 bottom-0 z-[99] mobile-menu flex flex-col pt-28 px-6 pb-8"
          >
            <div className="flex flex-col gap-2 flex-1">
              {navLinks.map((link, i) => (
                <motion.div
                  key={link.href}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.07 }}
                >
                  <Link
                    to={link.href}
                    className={`block px-5 py-4 rounded-xl text-lg font-medium border transition-all ${
                      location.pathname === link.href
                        ? 'border-yellow-500/50 text-yellow-500 bg-yellow-500/10'
                        : 'border-white/5 text-white/80 hover:border-yellow-500/30 hover:text-white'
                    }`}
                  >
                    {link.label}
                  </Link>
                </motion.div>
              ))}
            </div>
            <div className="space-y-3 mt-6">
              <a
                href="tel:+919914542500"
                className="flex items-center justify-center gap-2 w-full py-4 rounded-xl border border-yellow-500/30 text-yellow-500 font-medium"
              >
                <FiPhone /> +91 99145 42500
              </a>
              <a
                href="https://wa.me/919914542500"
                className="btn-gold w-full py-4 rounded-xl text-center text-base font-bold block"
              >
                WhatsApp Us
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
