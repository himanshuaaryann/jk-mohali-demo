import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

interface LoadingScreenProps {
  onComplete: () => void;
}

export default function LoadingScreen({ onComplete }: LoadingScreenProps) {
  const [progress, setProgress] = useState(0);
  const [phase, setPhase] = useState(0);

  useEffect(() => {
    const timer = setTimeout(() => {
      const interval = setInterval(() => {
        setProgress(prev => {
          if (prev >= 100) {
            clearInterval(interval);
            setTimeout(onComplete, 500);
            return 100;
          }
          return prev + 2;
        });
      }, 30);
      return () => clearInterval(interval);
    }, 400);

    const phaseTimer1 = setTimeout(() => setPhase(1), 600);
    const phaseTimer2 = setTimeout(() => setPhase(2), 1200);
    const phaseTimer3 = setTimeout(() => setPhase(3), 1800);

    return () => {
      clearTimeout(timer);
      clearTimeout(phaseTimer1);
      clearTimeout(phaseTimer2);
      clearTimeout(phaseTimer3);
    };
  }, [onComplete]);

  return (
    <motion.div
      className="fixed inset-0 z-[9999] flex flex-col items-center justify-center loading-screen"
      exit={{ opacity: 0, scale: 1.05 }}
      transition={{ duration: 0.6, ease: 'easeInOut' }}
    >
      {/* Background particles */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {[...Array(20)].map((_, i) => (
          <div
            key={i}
            className="absolute rounded-full"
            style={{
              width: Math.random() * 6 + 2 + 'px',
              height: Math.random() * 6 + 2 + 'px',
              left: Math.random() * 100 + '%',
              top: Math.random() * 100 + '%',
              background: `rgba(201, 168, 76, ${Math.random() * 0.4 + 0.1})`,
              animation: `particleFloat ${Math.random() * 6 + 4}s linear ${Math.random() * 3}s infinite`
            }}
          />
        ))}
      </div>

      {/* Logo container */}
      <div className="relative flex flex-col items-center">
        {/* Rotating border ring */}
        <div className="relative w-40 h-40 mb-8">
          <motion.div
            className="absolute inset-0 rounded-full"
            style={{
              background: 'conic-gradient(from 0deg, #C9A84C, #E8C97A, transparent, #C9A84C)',
              filter: 'blur(1px)'
            }}
            animate={{ rotate: 360 }}
            transition={{ duration: 3, repeat: Infinity, ease: 'linear' }}
          />
          <div className="absolute inset-1 rounded-full bg-[#0A0A0F] flex items-center justify-center">
            <motion.div
              initial={{ opacity: 0, scale: 0.5 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.3, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
              className="text-center"
            >
              <div className="text-5xl font-bold text-gold-gradient" style={{ fontFamily: 'Playfair Display, serif' }}>
                JK
              </div>
            </motion.div>
          </div>

          {/* Pulse rings */}
          <motion.div
            className="absolute inset-0 rounded-full border border-yellow-500/20"
            animate={{ scale: [1, 1.3, 1.6], opacity: [0.6, 0.3, 0] }}
            transition={{ duration: 2, repeat: Infinity, ease: 'easeOut' }}
          />
          <motion.div
            className="absolute inset-0 rounded-full border border-yellow-500/10"
            animate={{ scale: [1, 1.5, 2], opacity: [0.4, 0.2, 0] }}
            transition={{ duration: 2, repeat: Infinity, ease: 'easeOut', delay: 0.5 }}
          />
        </div>

        {/* Company name */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: phase >= 1 ? 1 : 0, y: phase >= 1 ? 0 : 20 }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="text-center mb-2"
        >
          <h1 className="text-4xl md:text-5xl font-bold text-gold-gradient tracking-widest"
            style={{ fontFamily: 'Playfair Display, serif' }}>
            JK PROPERTIES
          </h1>
        </motion.div>

        {/* Tagline */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: phase >= 2 ? 1 : 0, y: phase >= 2 ? 0 : 15 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="text-center mb-12"
        >
          <div className="flex items-center gap-3">
            <div className="h-px w-16 bg-gradient-to-r from-transparent to-yellow-500/70"></div>
            <p className="text-sm uppercase tracking-[0.3em] text-yellow-500/80 font-light">
              Since 2006
            </p>
            <div className="h-px w-16 bg-gradient-to-l from-transparent to-yellow-500/70"></div>
          </div>
          <p className="text-white/40 text-sm mt-2 tracking-wider">Your Trusted Real Estate Partner</p>
        </motion.div>

        {/* Progress bar */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: phase >= 3 ? 1 : 0 }}
          transition={{ duration: 0.5 }}
          className="w-64 md:w-80"
        >
          <div className="flex justify-between mb-2">
            <span className="text-xs text-white/30 tracking-widest uppercase">Loading</span>
            <span className="text-xs text-yellow-500/70">{progress}%</span>
          </div>
          <div className="h-0.5 bg-white/5 rounded-full overflow-hidden">
            <motion.div
              className="h-full rounded-full"
              style={{
                width: `${progress}%`,
                background: 'linear-gradient(90deg, #C9A84C, #E8C97A)'
              }}
              transition={{ ease: 'easeOut' }}
            />
          </div>
        </motion.div>

        {/* Location tagline */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: phase >= 2 ? 0.5 : 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mt-8 text-center"
        >
          <p className="text-white/30 text-xs tracking-[0.2em] uppercase">
            Mohali · Chandigarh · Zirakpur · Tricity
          </p>
        </motion.div>
      </div>
    </motion.div>
  );
}
