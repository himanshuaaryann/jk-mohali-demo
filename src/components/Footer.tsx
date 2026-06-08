import { Link } from 'react-router-dom';
import { FaWhatsapp, FaPhone, FaMapMarkerAlt, FaFacebook, FaInstagram, FaYoutube, FaLinkedin } from 'react-icons/fa';
import { FiMail } from 'react-icons/fi';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer-bg border-t border-yellow-500/10">
      {/* Main Footer */}
      <div className="max-w-7xl mx-auto px-4 md:px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-3 mb-5">
              <div className="w-12 h-12 rounded-xl flex items-center justify-center"
                style={{ background: 'linear-gradient(135deg, #C9A84C, #E8C97A)' }}>
                <span className="text-black font-bold text-xl" style={{ fontFamily: 'Playfair Display, serif' }}>JK</span>
              </div>
              <div>
                <div className="text-white font-bold text-xl" style={{ fontFamily: 'Playfair Display, serif' }}>JK Properties</div>
                <div className="text-[10px] text-yellow-500/70 tracking-[0.2em] uppercase">Since 2006</div>
              </div>
            </div>
            <p className="text-white/50 text-sm leading-relaxed mb-6">
              Your trusted real estate partner in Mohali, Chandigarh & Tricity since 2006. 18+ years of excellence in premium property solutions.
            </p>
            <div className="flex gap-3">
              {[
                { icon: FaFacebook, href: '#', label: 'Facebook' },
                { icon: FaInstagram, href: '#', label: 'Instagram' },
                { icon: FaYoutube, href: '#', label: 'YouTube' },
                { icon: FaLinkedin, href: '#', label: 'LinkedIn' },
              ].map(({ icon: Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  className="w-9 h-9 rounded-lg border border-yellow-500/20 flex items-center justify-center text-white/50 hover:text-yellow-500 hover:border-yellow-500/50 transition-all"
                  aria-label={label}
                >
                  <Icon className="w-4 h-4" />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white font-semibold mb-5 text-sm uppercase tracking-widest">Quick Links</h3>
            <ul className="space-y-3">
              {[
                { label: 'Home', href: '/' },
                { label: 'All Properties', href: '/properties' },
                { label: 'About Us', href: '/about' },
                { label: 'Our Services', href: '/services' },
                { label: 'EMI Calculator', href: '/emi-calculator' },
                { label: 'Contact Us', href: '/contact' },
              ].map(({ label, href }) => (
                <li key={href}>
                  <Link
                    to={href}
                    className="text-white/50 hover:text-yellow-500 text-sm transition-colors flex items-center gap-2 group"
                  >
                    <span className="w-4 h-px bg-yellow-500/30 group-hover:w-6 transition-all" />
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Property Types */}
          <div>
            <h3 className="text-white font-semibold mb-5 text-sm uppercase tracking-widest">Properties</h3>
            <ul className="space-y-3">
              {[
                'Luxury Flats',
                'Premium Villas',
                'Independent Floors',
                'Commercial SCOs',
                'Residential Plots',
                'Commercial Spaces',
              ].map((item) => (
                <li key={item}>
                  <Link
                    to="/properties"
                    className="text-white/50 hover:text-yellow-500 text-sm transition-colors flex items-center gap-2 group"
                  >
                    <span className="w-4 h-px bg-yellow-500/30 group-hover:w-6 transition-all" />
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-white font-semibold mb-5 text-sm uppercase tracking-widest">Contact Us</h3>
            <div className="space-y-4">
              <a
                href="https://maps.google.com/?q=SCO+678+Sector+70+Mohali"
                target="_blank"
                rel="noopener noreferrer"
                className="flex gap-3 group"
              >
                <FaMapMarkerAlt className="w-4 h-4 text-yellow-500 mt-0.5 flex-shrink-0" />
                <span className="text-white/50 text-sm leading-relaxed group-hover:text-white/80 transition-colors">
                  SCO 678, 3rd Floor, Near Petrol Pump,<br />
                  Sector 70, Mohali (SAS Nagar),<br />
                  Punjab 160071
                </span>
              </a>
              <a href="tel:+919914542500" className="flex items-center gap-3 group">
                <FaPhone className="w-4 h-4 text-yellow-500 flex-shrink-0" />
                <span className="text-white/50 text-sm group-hover:text-yellow-500 transition-colors">+91 99145 42500</span>
              </a>
              <a href="mailto:info@jkproperties.in" className="flex items-center gap-3 group">
                <FiMail className="w-4 h-4 text-yellow-500 flex-shrink-0" />
                <span className="text-white/50 text-sm group-hover:text-yellow-500 transition-colors">info@jkproperties.in</span>
              </a>
              <a
                href="https://wa.me/919914542500"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 group"
              >
                <FaWhatsapp className="w-4 h-4 text-green-500 flex-shrink-0" />
                <span className="text-white/50 text-sm group-hover:text-green-400 transition-colors">Chat on WhatsApp</span>
              </a>
            </div>

            {/* Office hours */}
            <div className="mt-6 p-4 rounded-lg border border-yellow-500/10 bg-yellow-500/5">
              <p className="text-yellow-500/80 text-xs font-semibold uppercase tracking-wider mb-2">Office Hours</p>
              <p className="text-white/50 text-xs">Mon – Sat: 9:00 AM – 7:00 PM</p>
              <p className="text-white/50 text-xs">Sunday: By Appointment</p>
            </div>
          </div>
        </div>
      </div>

      {/* Gold divider */}
      <div className="gold-line" />

      {/* Bottom bar */}
      <div className="max-w-7xl mx-auto px-4 md:px-6 py-6">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-white/30 text-xs text-center md:text-left">
            © {currentYear} JK Properties. All rights reserved. | SCO 678, Sector 70, Mohali
          </p>
          <div className="flex items-center gap-4">
            <Link to="/properties" className="text-white/30 text-xs hover:text-yellow-500/60 transition-colors">Privacy Policy</Link>
            <span className="text-white/20">·</span>
            <Link to="/properties" className="text-white/30 text-xs hover:text-yellow-500/60 transition-colors">Terms of Service</Link>
            <span className="text-white/20">·</span>
            <span className="text-white/30 text-xs">RERA Compliant</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
