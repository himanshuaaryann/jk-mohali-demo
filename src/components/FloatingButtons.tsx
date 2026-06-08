import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaWhatsapp, FaPhoneAlt } from 'react-icons/fa';
import { FiArrowUp } from 'react-icons/fi';

export default function FloatingButtons() {
  const [showBackToTop, setShowBackToTop] = useState(false);

  useEffect(() => {
    const handleScroll = () => setShowBackToTop(window.scrollY > 500);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => window.scrollTo({ top: 0, behavior: 'smooth' });

  return (
    <>
      {/* WhatsApp */}
      <motion.a
        href="https://wa.me/919914542500?text=Hello%20JK%20Properties%2C%20I%20am%20interested%20in%20your%20properties."
        target="_blank"
        rel="noopener noreferrer"
        className="whatsapp-float"
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: 2, type: 'spring' }}
        title="Chat on WhatsApp"
      >
        <div className="absolute inset-0 rounded-full bg-green-400/20 animate-ping" />
        <FaWhatsapp className="w-7 h-7 text-white relative z-10" />
      </motion.a>

      {/* Call */}
      <motion.a
        href="tel:+919914542500"
        className="call-float"
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: 2.2, type: 'spring' }}
        title="Call Us"
      >
        <FaPhoneAlt className="w-5 h-5 text-black" />
      </motion.a>

      {/* Back to Top */}
      <AnimatePresence>
        {showBackToTop && (
          <motion.button
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0, opacity: 0 }}
            onClick={scrollToTop}
            className="back-to-top"
            title="Back to top"
          >
            <FiArrowUp className="w-5 h-5 text-yellow-500" />
          </motion.button>
        )}
      </AnimatePresence>
    </>
  );
}
