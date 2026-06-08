import { useState } from 'react';
import { FiX } from 'react-icons/fi';
import { FaWhatsapp } from 'react-icons/fa';

const notices = [
  '🏠 New Luxury Villas Available in Aerocity, Mohali — Starting ₹1.8 Cr',
  '📞 Free Property Consultation: Call +91 99145 42500',
  '🏢 Premium SCOs in Sector 70, Mohali — Investment Opportunity',
  '✅ RERA Verified Properties | Legal Cleared | Bank Loans Available',
  '🌟 JK Properties — Trusted Since 2006 | 2500+ Happy Clients',
];

export default function NoticeBar() {
  const [visible, setVisible] = useState(true);

  if (!visible) return null;

  const combined = [...notices, ...notices].join('  •  ');

  return (
    <div className="notice-bar fixed top-0 left-0 right-0 z-[110] h-9 flex items-center overflow-hidden"
      style={{ background: 'linear-gradient(90deg, #8B6914, #C9A84C, #E8C97A, #C9A84C, #8B6914)' }}>
      {/* Marquee text */}
      <div className="flex-1 overflow-hidden">
        <div className="marquee-inner text-xs text-black font-semibold tracking-wide">
          <span className="px-8">{combined}</span>
          <span className="px-8">{combined}</span>
        </div>
      </div>

      {/* WhatsApp quick button */}
      <a
        href="https://wa.me/919914542500"
        target="_blank"
        rel="noopener noreferrer"
        className="flex-shrink-0 flex items-center gap-1.5 px-3 h-full bg-black/15 hover:bg-black/25 transition-colors text-black text-xs font-bold border-l border-black/20"
      >
        <FaWhatsapp className="w-3.5 h-3.5" />
        <span className="hidden sm:inline">WhatsApp</span>
      </a>

      {/* Close */}
      <button
        onClick={() => setVisible(false)}
        className="flex-shrink-0 w-9 h-9 flex items-center justify-center text-black hover:bg-black/15 transition-colors border-l border-black/20"
      >
        <FiX className="w-3.5 h-3.5" />
      </button>
    </div>
  );
}
