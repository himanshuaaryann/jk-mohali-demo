import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import CountUp from 'react-countup';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, Pagination, Navigation } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/pagination';
import 'swiper/css/navigation';

import { FaMapMarkerAlt, FaWhatsapp, FaPhone, FaStar, FaQuoteLeft, FaChevronRight } from 'react-icons/fa';
import { FiSearch, FiArrowRight } from 'react-icons/fi';
import { MdVerified, MdSupportAgent, MdHandshake } from 'react-icons/md';
import { BsBuilding, BsShieldCheck, BsGraphUpArrow } from 'react-icons/bs';

import PropertyCard from '../components/PropertyCard';
import {
  featuredProperties, inventoryLocations, propertyTypes,
  testimonials, services, stats, whyChooseUs
} from '../data/properties';

// ─── Hero Section ───────────────────────────────────────────────────────────

function HeroSection() {
  const [activeSlide, setActiveSlide] = useState(0);
  const heroImages = [
    "https://images.pexels.com/photos/14998334/pexels-photo-14998334.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=900&w=1600",
    "https://images.pexels.com/photos/30781823/pexels-photo-30781823.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=900&w=1600",
    "https://images.pexels.com/photos/8135492/pexels-photo-8135492.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=900&w=1600",
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveSlide(prev => (prev + 1) % heroImages.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section className="relative h-screen min-h-[700px] flex items-center overflow-hidden">
      {/* Background images */}
      {heroImages.map((img, i) => (
        <div
          key={i}
          className="absolute inset-0 transition-opacity duration-1500"
          style={{ opacity: activeSlide === i ? 1 : 0 }}
        >
          <img src={img} alt="" className="w-full h-full object-cover" />
        </div>
      ))}

      {/* Overlays */}
      <div className="absolute inset-0 hero-overlay" />
      <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/30 to-transparent" />

      {/* Gold particle effects */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {[...Array(8)].map((_, i) => (
          <div
            key={i}
            className="absolute w-1 h-1 rounded-full bg-yellow-500/40"
            style={{
              left: `${10 + i * 12}%`,
              animation: `particleFloat ${5 + i}s linear ${i * 1.2}s infinite`
            }}
          />
        ))}
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 md:px-6 w-full pt-16 md:pt-24 lg:pt-28">
        <div className="max-w-3xl">
          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.7 }}
            className="flex items-center gap-2 mb-6"
          >
            <div className="h-px w-10 bg-gradient-to-r from-yellow-500 to-yellow-300" />
            <span className="text-yellow-500 text-xs uppercase tracking-[0.25em] font-medium">
              Trusted Since 2006 • Mohali's #1 Real Estate
            </span>
          </motion.div>

          {/* Main headline */}
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
            className="text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-bold text-white leading-tight mb-6"
            style={{ fontFamily: 'Playfair Display, serif' }}
          >
            Your Trusted Real
            <br />
            Estate Partner{' '}
            <span className="text-gold-gradient">Since 2006</span>
          </motion.h1>

          {/* Sub */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6, duration: 0.7 }}
            className="text-white/70 text-lg md:text-xl mb-8 leading-relaxed max-w-xl"
          >
            Premium Properties Across{' '}
            <span className="text-yellow-500/90">Mohali, Chandigarh, Zirakpur & Tricity</span>
          </motion.p>

          {/* CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8, duration: 0.7 }}
            className="flex flex-wrap gap-4 mb-12"
          >
            <Link to="/properties" className="btn-gold px-8 py-4 rounded-xl text-base font-bold flex items-center gap-2 group">
              Explore Properties
              <FiArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Link>
            <Link to="/contact" className="btn-outline-gold px-8 py-4 rounded-xl text-base font-bold flex items-center gap-2">
              Contact Us
              <FaPhone className="w-4 h-4" />
            </Link>
          </motion.div>

          {/* Quick stats */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1, duration: 0.7 }}
            className="flex flex-wrap gap-6"
          >
            {[
              { val: '18+', label: 'Years Experience' },
              { val: '2500+', label: 'Properties Sold' },
              { val: '3000+', label: 'Happy Clients' },
            ].map(({ val, label }) => (
              <div key={label} className="flex items-center gap-3">
                <div className="text-2xl font-bold text-gold-gradient" style={{ fontFamily: 'Playfair Display, serif' }}>{val}</div>
                <div className="h-8 w-px bg-yellow-500/30" />
                <div className="text-white/50 text-xs uppercase tracking-wider">{label}</div>
              </div>
            ))}
          </motion.div>
        </div>
      </div>

      {/* Slide indicators */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex gap-2 z-10">
        {heroImages.map((_, i) => (
          <button
            key={i}
            onClick={() => setActiveSlide(i)}
            className={`h-1 rounded-full transition-all duration-500 ${activeSlide === i ? 'w-8 bg-yellow-500' : 'w-3 bg-white/30'}`}
          />
        ))}
      </div>

      {/* Scroll indicator */}
      <motion.div
        animate={{ y: [0, 10, 0] }}
        transition={{ repeat: Infinity, duration: 2 }}
        className="absolute bottom-8 right-8 flex flex-col items-center gap-2 text-white/30 z-10"
      >
        <span className="text-xs uppercase tracking-widest rotate-90 origin-center">Scroll</span>
        <div className="w-px h-12 bg-gradient-to-b from-yellow-500/50 to-transparent" />
      </motion.div>
    </section>
  );
}

// ─── Search Filter ───────────────────────────────────────────────────────────

function SearchFilter() {
  const [propertyType, setPropertyType] = useState('');
  const [location, setLocation] = useState('');
  const [budget, setBudget] = useState('');

  return (
    <section className="relative z-20 -mt-8 md:-mt-16 lg:-mt-16">
      <div className="max-w-5xl mx-auto px-4 md:px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="glass-card-dark p-6 md:p-8 rounded-2xl shadow-2xl shadow-black/50"
          style={{ border: '1px solid rgba(201,168,76,0.25)' }}
        >
          <div className="text-center mb-6">
            <h2 className="text-xl font-bold text-white mb-1" style={{ fontFamily: 'Playfair Display, serif' }}>
              Find Your Dream Property
            </h2>
            <p className="text-white/40 text-sm">Search from 300+ premium properties across Tricity</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <select
              value={propertyType}
              onChange={e => setPropertyType(e.target.value)}
              className="input-luxury px-4 py-3 rounded-lg text-sm cursor-pointer"
            >
              <option value="" style={{ background: '#111' }}>Property Type</option>
              {['Flat', 'Villa', 'Independent Floor', 'Commercial', 'SCO', 'Plot'].map(t => (
                <option key={t} value={t} style={{ background: '#111' }}>{t}</option>
              ))}
            </select>
            <select
              value={location}
              onChange={e => setLocation(e.target.value)}
              className="input-luxury px-4 py-3 rounded-lg text-sm cursor-pointer"
            >
              <option value="" style={{ background: '#111' }}>Location</option>
              {inventoryLocations.map(l => (
                <option key={l} value={l} style={{ background: '#111' }}>{l}</option>
              ))}
            </select>
            <select
              value={budget}
              onChange={e => setBudget(e.target.value)}
              className="input-luxury px-4 py-3 rounded-lg text-sm cursor-pointer"
            >
              <option value="" style={{ background: '#111' }}>Budget</option>
              {['Under 50L', '50L - 1Cr', '1Cr - 2Cr', '2Cr - 5Cr', '5Cr+'].map(b => (
                <option key={b} value={b} style={{ background: '#111' }}>{b}</option>
              ))}
            </select>
            <Link
              to="/properties"
              className="btn-gold py-3 rounded-lg text-sm font-bold flex items-center justify-center gap-2"
            >
              <FiSearch className="w-4 h-4" />
              Search Properties
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

// ─── Featured Properties ─────────────────────────────────────────────────────

function FeaturedProperties() {
  return (
    <section className="py-16 md:py-24 section-dark">
      <div className="max-w-7xl mx-auto px-4 md:px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-14"
        >
          <span className="text-yellow-500/70 text-xs uppercase tracking-[0.3em] font-medium">Hand-Picked For You</span>
          <h2 className="text-3xl md:text-5xl font-bold text-white mt-3 mb-4" style={{ fontFamily: 'Playfair Display, serif' }}>
            Featured <span className="text-gold-gradient">Properties</span>
          </h2>
          <div className="section-divider mx-auto" />
          <p className="text-white/50 mt-4 max-w-xl mx-auto">
            Explore our carefully curated selection of premium properties across Mohali, Chandigarh & Tricity
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {featuredProperties.map((property, i) => (
            <PropertyCard key={property.id} property={property} index={i} />
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-center mt-12"
        >
          <Link to="/properties" className="btn-outline-gold px-10 py-4 rounded-xl font-bold inline-flex items-center gap-2 group">
            View All Properties
            <FiArrowRight className="group-hover:translate-x-1 transition-transform" />
          </Link>
        </motion.div>
      </div>
    </section>
  );
}

// ─── EMI Calculator ──────────────────────────────────────────────────────────

function EMICalculator() {
  const [loanAmount, setLoanAmount] = useState(5000000);
  const [interestRate, setInterestRate] = useState(8.5);
  const [tenure, setTenure] = useState(20);

  const calculateEMI = () => {
    const r = interestRate / 12 / 100;
    const n = tenure * 12;
    if (r === 0) return loanAmount / n;
    const emi = (loanAmount * r * Math.pow(1 + r, n)) / (Math.pow(1 + r, n) - 1);
    return Math.round(emi);
  };

  const emi = calculateEMI();
  const totalPayment = emi * tenure * 12;
  const totalInterest = totalPayment - loanAmount;

  const formatINR = (n: number) => {
    if (n >= 10000000) return `₹${(n / 10000000).toFixed(2)} Cr`;
    if (n >= 100000) return `₹${(n / 100000).toFixed(2)} L`;
    return `₹${n.toLocaleString('en-IN')}`;
  };

  return (
    <section className="py-16 md:py-24 section-dark-3\">
      <div className="max-w-6xl mx-auto px-4 md:px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-14"
        >
          <span className="text-yellow-500/70 text-xs uppercase tracking-[0.3em]">Financial Planning</span>
          <h2 className="text-3xl md:text-5xl font-bold text-white mt-3 mb-4" style={{ fontFamily: 'Playfair Display, serif' }}>
            EMI <span className="text-gold-gradient">Calculator</span>
          </h2>
          <div className="section-divider mx-auto" />
          <p className="text-white/50 mt-4">Plan your dream home purchase with our instant EMI calculator</p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
          {/* Sliders */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="glass-card p-8 rounded-2xl"
          >
            <h3 className="text-white font-semibold text-lg mb-8" style={{ fontFamily: 'Playfair Display, serif' }}>
              Configure Your Loan
            </h3>

            {/* Loan Amount */}
            <div className="mb-8">
              <div className="flex justify-between mb-3">
                <label className="text-white/60 text-sm">Loan Amount</label>
                <span className="text-yellow-500 font-semibold text-sm">{formatINR(loanAmount)}</span>
              </div>
              <input
                type="range" min="500000" max="50000000" step="100000"
                value={loanAmount}
                onChange={e => setLoanAmount(Number(e.target.value))}
                className="w-full"
              />
              <div className="flex justify-between mt-1">
                <span className="text-white/30 text-xs">₹5 Lakh</span>
                <span className="text-white/30 text-xs">₹5 Crore</span>
              </div>
            </div>

            {/* Interest Rate */}
            <div className="mb-8">
              <div className="flex justify-between mb-3">
                <label className="text-white/60 text-sm">Interest Rate (p.a.)</label>
                <span className="text-yellow-500 font-semibold text-sm">{interestRate}%</span>
              </div>
              <input
                type="range" min="6" max="18" step="0.1"
                value={interestRate}
                onChange={e => setInterestRate(Number(e.target.value))}
                className="w-full"
              />
              <div className="flex justify-between mt-1">
                <span className="text-white/30 text-xs">6%</span>
                <span className="text-white/30 text-xs">18%</span>
              </div>
            </div>

            {/* Tenure */}
            <div className="mb-8">
              <div className="flex justify-between mb-3">
                <label className="text-white/60 text-sm">Loan Tenure</label>
                <span className="text-yellow-500 font-semibold text-sm">{tenure} Years</span>
              </div>
              <input
                type="range" min="1" max="30" step="1"
                value={tenure}
                onChange={e => setTenure(Number(e.target.value))}
                className="w-full"
              />
              <div className="flex justify-between mt-1">
                <span className="text-white/30 text-xs">1 Year</span>
                <span className="text-white/30 text-xs">30 Years</span>
              </div>
            </div>

            <Link to="/emi-calculator" className="btn-outline-gold w-full py-3.5 rounded-xl text-sm font-bold text-center block">
              Advanced Calculator →
            </Link>
          </motion.div>

          {/* Results */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-5"
          >
            {/* EMI */}
            <div className="emi-result p-7 text-center">
              <p className="text-white/50 text-sm mb-2 uppercase tracking-wider">Monthly EMI</p>
              <div className="text-4xl md:text-5xl font-bold text-gold-gradient mb-2" style={{ fontFamily: 'Playfair Display, serif' }}>
                ₹{emi.toLocaleString('en-IN')}
              </div>
              <p className="text-white/30 text-xs">Per month for {tenure} years</p>
            </div>

            {/* Breakdown */}
            <div className="grid grid-cols-1 gap-4">
              {[
                { label: 'Loan Amount', value: formatINR(loanAmount), color: 'text-blue-400' },
                { label: 'Total Interest', value: formatINR(totalInterest), color: 'text-orange-400' },
                { label: 'Total Payment', value: formatINR(totalPayment), color: 'text-green-400' },
              ].map(({ label, value, color }) => (
                <div key={label} className="glass-card p-5 rounded-xl flex items-center justify-between">
                  <span className="text-white/50 text-sm">{label}</span>
                  <span className={`font-bold text-lg ${color}`} style={{ fontFamily: 'Playfair Display, serif' }}>{value}</span>
                </div>
              ))}
            </div>

            {/* Chart bar */}
            <div className="glass-card p-5 rounded-xl">
              <p className="text-white/50 text-xs mb-3 uppercase tracking-wider">Payment Breakdown</p>
              <div className="flex rounded-lg overflow-hidden h-5">
                <div
                  className="bg-blue-400 transition-all duration-700"
                  style={{ width: `${(loanAmount / totalPayment) * 100}%` }}
                  title="Principal"
                />
                <div
                  className="bg-orange-400 transition-all duration-700"
                  style={{ width: `${(totalInterest / totalPayment) * 100}%` }}
                  title="Interest"
                />
              </div>
              <div className="flex gap-4 mt-3">
                <div className="flex items-center gap-1.5">
                  <div className="w-3 h-3 rounded-full bg-blue-400" />
                  <span className="text-white/40 text-xs">Principal</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <div className="w-3 h-3 rounded-full bg-orange-400" />
                  <span className="text-white/40 text-xs">Interest</span>
                </div>
              </div>
            </div>

            {/* CTA */}
            <a
              href="https://wa.me/919914542500?text=Hi%2C%20I%20need%20home%20loan%20assistance."
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 w-full py-4 rounded-xl bg-green-500/20 border border-green-500/30 text-green-400 font-semibold hover:bg-green-500/30 transition-colors"
            >
              <FaWhatsapp className="w-5 h-5" />
              Get Loan Assistance on WhatsApp
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

// ─── Why Choose Us ───────────────────────────────────────────────────────────

function WhyChooseUs() {
  const icons: Record<string, React.ReactNode> = {
    '🏆': <BsGraphUpArrow className="w-7 h-7" />,
    '✅': <MdVerified className="w-7 h-7" />,
    '👨‍💼': <MdSupportAgent className="w-7 h-7" />,
    '🤝': <MdHandshake className="w-7 h-7" />,
    '💎': <BsShieldCheck className="w-7 h-7" />,
    '🌐': <BsBuilding className="w-7 h-7" />,
  };

  return (
    <section className="py-16 md:py-24 section-dark-2">
      <div className="max-w-7xl mx-auto px-4 md:px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-14"
        >
          <span className="text-yellow-500/70 text-xs uppercase tracking-[0.3em]">Our Promise</span>
          <h2 className="text-3xl md:text-5xl font-bold text-white mt-3 mb-4" style={{ fontFamily: 'Playfair Display, serif' }}>
            Why Choose <span className="text-gold-gradient">JK Properties</span>
          </h2>
          <div className="section-divider mx-auto" />
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {whyChooseUs.map((item, i) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="glass-card p-7 rounded-2xl group hover:border-yellow-500/30 transition-all hover:-translate-y-1"
            >
              <div className="w-14 h-14 rounded-xl mb-5 flex items-center justify-center text-yellow-500 transition-all group-hover:scale-110"
                style={{ background: 'linear-gradient(135deg, rgba(201,168,76,0.15), rgba(201,168,76,0.05))' }}>
                {icons[item.icon] || <span className="text-2xl">{item.icon}</span>}
              </div>
              <h3 className="text-white font-semibold text-lg mb-3" style={{ fontFamily: 'Playfair Display, serif' }}>
                {item.title}
              </h3>
              <p className="text-white/50 text-sm leading-relaxed">{item.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── Inventory Section ───────────────────────────────────────────────────────

function InventorySection() {
  const [activeLocation, setActiveLocation] = useState('Mohali');
  const [activeType, setActiveType] = useState('Flats');

  return (
    <section className="py-16 md:py-24 section-dark">
      <div className="max-w-7xl mx-auto px-4 md:px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-14"
        >
          <span className="text-yellow-500/70 text-xs uppercase tracking-[0.3em]">Explore Locations</span>\n          <h2 className="text-3xl md:text-5xl font-bold text-white mt-3 mb-4" style={{ fontFamily: 'Playfair Display, serif' }}>\n            Inventory Around <span className="text-gold-gradient">Mohali</span>
          </h2>
          <div className="section-divider mx-auto" />
        </motion.div>

        {/* Location tabs */}
        <div className="flex flex-wrap justify-center gap-2 mb-8">
          {inventoryLocations.map((loc) => (
            <button
              key={loc}
              onClick={() => setActiveLocation(loc)}
              className={`inventory-tab px-5 py-2.5 rounded-full text-sm font-medium border transition-all ${
                activeLocation === loc
                  ? 'border-transparent text-black bg-gradient-to-r from-yellow-500 to-yellow-300 shadow-lg shadow-yellow-500/20'
                  : 'border-white/10 text-white/60 hover:border-yellow-500/30 hover:text-white'
              }`}
            >
              {loc}
            </button>
          ))}
        </div>

        {/* Property type tabs */}
        <div className="flex flex-wrap justify-center gap-2 mb-12">
          {propertyTypes.map((type) => (
            <button
              key={type.name}
              onClick={() => setActiveType(type.name)}
              className={`flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-medium border transition-all ${
                activeType === type.name
                  ? 'border-yellow-500/50 bg-yellow-500/10 text-yellow-500'
                  : 'border-white/10 text-white/60 hover:border-yellow-500/20 hover:text-white'
              }`}
            >
              <span>{type.icon}</span>
              <span>{type.name}</span>
              <span className={`text-xs px-1.5 py-0.5 rounded-full ${
                activeType === type.name ? 'bg-yellow-500/20 text-yellow-400' : 'bg-white/5 text-white/40'
              }`}>{type.count}</span>
            </button>
          ))}
        </div>

        {/* Featured location card */}
        <motion.div
          key={`${activeLocation}-${activeType}`}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="glass-card p-8 rounded-2xl text-center"
          style={{ border: '1px solid rgba(201,168,76,0.2)' }}
        >
          <div className="text-4xl mb-4">{propertyTypes.find(t => t.name === activeType)?.icon}</div>
          <h3 className="text-2xl font-bold text-white mb-2" style={{ fontFamily: 'Playfair Display, serif' }}>
            {activeType} in {activeLocation}
          </h3>
          <p className="text-yellow-500/70 text-sm mb-6">
            {propertyTypes.find(t => t.name === activeType)?.count}+ available properties
          </p>
          <p className="text-white/40 text-sm max-w-md mx-auto mb-8">
            Discover premium {activeType.toLowerCase()} options in {activeLocation} with transparent pricing, legal verification, and end-to-end support by JK Properties.
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            <Link to="/properties" className="btn-gold px-8 py-3.5 rounded-xl text-sm font-bold inline-flex items-center gap-2">
              View {activeType} in {activeLocation}
              <FaChevronRight className="w-3 h-3" />
            </Link>
            <a
              href={`https://wa.me/919914542500?text=Hi%2C%20I%20am%20looking%20for%20${encodeURIComponent(activeType)}%20in%20${encodeURIComponent(activeLocation)}.`}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 px-8 py-3.5 rounded-xl border border-green-500/30 text-green-400 text-sm font-medium hover:bg-green-500/10 transition-colors"
            >
              <FaWhatsapp /> WhatsApp Inquiry
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

// ─── Services Section ────────────────────────────────────────────────────────

function ServicesSection() {
  return (
    <section className="py-16 md:py-24 section-dark-2">
      <div className="max-w-7xl mx-auto px-4 md:px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-14"
        >
          <span className="text-yellow-500/70 text-xs uppercase tracking-[0.3em]">What We Offer</span>
          <h2 className="text-3xl md:text-5xl font-bold text-white mt-3 mb-4" style={{ fontFamily: 'Playfair Display, serif' }}>
            Luxury <span className="text-gold-gradient">Services</span>
          </h2>
          <div className="section-divider mx-auto" />
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, i) => (
            <motion.div
              key={service.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="service-card p-8"
            >
              <div className="text-4xl mb-5">{service.icon}</div>
              <h3 className="text-white font-bold text-xl mb-3" style={{ fontFamily: 'Playfair Display, serif' }}>
                {service.title}
              </h3>
              <p className="text-white/50 text-sm leading-relaxed mb-6">{service.description}</p>
              <ul className="space-y-2">
                {service.features.map((f) => (
                  <li key={f} className="flex items-center gap-2 text-sm text-white/40">
                    <div className="w-1.5 h-1.5 rounded-full bg-yellow-500/60" />
                    {f}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}

          {/* CTA card */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.5 }}
            className="service-card p-8 flex flex-col items-center justify-center text-center"
            style={{ background: 'linear-gradient(135deg, rgba(201,168,76,0.1), rgba(201,168,76,0.05))' }}
          >
            <div className="text-5xl mb-5">🌟</div>
            <h3 className="text-white font-bold text-xl mb-3" style={{ fontFamily: 'Playfair Display, serif' }}>
              Need Custom Service?
            </h3>
            <p className="text-white/50 text-sm leading-relaxed mb-6">
              Our team provides personalized real estate solutions tailored to your unique needs.
            </p>
            <Link to="/contact" className="btn-gold px-6 py-3 rounded-xl text-sm font-bold">
              Get Free Consultation
            </Link>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

// ─── Testimonials ────────────────────────────────────────────────────────────

function TestimonialsSection() {
  return (
    <section className="py-16 md:py-24 section-dark">
      <div className="max-w-7xl mx-auto px-4 md:px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-14"
        >
          <span className="text-yellow-500/70 text-xs uppercase tracking-[0.3em]">Client Stories</span>
          <h2 className="text-3xl md:text-5xl font-bold text-white mt-3 mb-4" style={{ fontFamily: 'Playfair Display, serif' }}>
            What Our <span className="text-gold-gradient">Clients Say</span>
          </h2>
          <div className="section-divider mx-auto" />
        </motion.div>

        <Swiper
          modules={[Autoplay, Pagination, Navigation]}
          spaceBetween={24}
          slidesPerView={1}
          breakpoints={{
            640: { slidesPerView: 1 },
            768: { slidesPerView: 2 },
            1024: { slidesPerView: 3 },
          }}
          autoplay={{ delay: 4000, disableOnInteraction: false }}
          pagination={{ clickable: true }}
          loop
          className="pb-12"
        >
          {testimonials.map((t) => (
            <SwiperSlide key={t.id}>
              <div className="testimonial-card p-7 h-full">
                <div className="flex items-start justify-between mb-5">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-full flex items-center justify-center text-black font-bold text-sm flex-shrink-0"
                      style={{ background: 'linear-gradient(135deg, #C9A84C, #E8C97A)' }}>
                      {t.avatar}
                    </div>
                    <div>
                      <div className="text-white font-semibold text-sm">{t.name}</div>
                      <div className="text-white/40 text-xs">{t.role}</div>
                    </div>
                  </div>
                  <FaQuoteLeft className="w-6 h-6 text-yellow-500/20 flex-shrink-0" />
                </div>

                <div className="flex gap-1 mb-4">
                  {[...Array(t.rating)].map((_, i) => (
                    <FaStar key={i} className="w-3.5 h-3.5 text-yellow-500" />
                  ))}
                </div>

                <p className="text-white/60 text-sm leading-relaxed mb-5 italic">"{t.review}"</p>

                <div className="pt-4 border-t border-white/5">
                  <p className="text-yellow-500/60 text-xs flex items-center gap-1.5">
                    <FaMapMarkerAlt className="w-3 h-3" />
                    {t.property}
                  </p>
                </div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </section>
  );
}

// ─── Stats Section ───────────────────────────────────────────────────────────

function StatsSection() {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.3 });

  return (
    <section className="py-16 md:py-20 relative overflow-hidden" ref={ref}>
      {/* Background */}
      <div className="absolute inset-0">
        <img
          src="https://images.pexels.com/photos/2771935/pexels-photo-2771935.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=600&w=1600"
          alt=""
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/85" />
        <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/50 to-black/70" />
      </div>

      <div className="relative z-10 max-w-6xl mx-auto px-4 md:px-6">
        <div className="text-center mb-14">
          <h2 className="text-3xl md:text-4xl font-bold text-white" style={{ fontFamily: 'Playfair Display, serif' }}>
            Trusted by <span className="text-gold-gradient">Thousands</span> Across Tricity
          </h2>
        </div>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.15 }}
              className="text-center"
            >
              <div className="text-4xl md:text-5xl font-bold stat-number mb-2" style={{ fontFamily: 'Playfair Display, serif' }}>
                {stat.prefix}
                {inView ? (
                  <CountUp end={stat.value} duration={2.5} separator="," />
                ) : '0'}
                {stat.suffix}
              </div>
              <div className="text-white/50 text-sm uppercase tracking-wider">{stat.label}</div>
              <div className="w-8 h-px bg-gradient-to-r from-transparent via-yellow-500 to-transparent mx-auto mt-3" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── About Section ───────────────────────────────────────────────────────────

function AboutSection() {
  return (
    <section className="py-16 md:py-24 section-dark-2">
      <div className="max-w-7xl mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Image */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="relative rounded-2xl overflow-hidden">
              <img
                src="https://images.pexels.com/photos/37334932/pexels-photo-37334932.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=700&w=800"
                alt="JK Properties Office"
                className="w-full h-[500px] object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
            </div>

            {/* Floating badge */}
            <div className="absolute -bottom-6 -right-6 glass-card-dark p-6 rounded-2xl text-center w-44"
              style={{ border: '1px solid rgba(201,168,76,0.3)' }}>
              <div className="text-4xl font-bold text-gold-gradient" style={{ fontFamily: 'Playfair Display, serif' }}>18+</div>
              <div className="text-white/60 text-xs mt-1">Years of Excellence</div>
            </div>

            {/* Top badge */}
            <div className="absolute -top-6 -left-6 glass-card-dark px-5 py-3 rounded-xl"
              style={{ border: '1px solid rgba(201,168,76,0.3)' }}>
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                <span className="text-white/70 text-xs">Mohali's Most Trusted</span>
              </div>
            </div>
          </motion.div>

          {/* Content */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <span className="text-yellow-500/70 text-xs uppercase tracking-[0.3em]">Our Story</span>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mt-3 mb-6" style={{ fontFamily: 'Playfair Display, serif' }}>
              About <span className="text-gold-gradient">JK Properties</span>
            </h2>

            <p className="text-white/60 leading-relaxed mb-5">
              Founded in 2006, JK Properties has grown to become one of the most trusted and reputable real estate agencies in the Tricity region. Located at SCO 678, Sector 70, Mohali, we have served thousands of families and investors over the past 18+ years.
            </p>
            <p className="text-white/60 leading-relaxed mb-8">
              Our deep understanding of the Mohali, Chandigarh, Zirakpur, Kharar, and New Chandigarh markets allows us to provide unmatched guidance to both buyers and sellers. We believe in transparency, integrity, and delivering value beyond expectations.
            </p>

            <div className="grid grid-cols-2 gap-4 mb-8">
              {[
                { icon: '🏢', label: 'RERA Registered' },
                { icon: '📋', label: 'Legal Verified Properties' },
                { icon: '🤝', label: 'Bank Loan Assistance' },
                { icon: '📍', label: 'Tricity Coverage' },
              ].map(({ icon, label }) => (
                <div key={label} className="flex items-center gap-3 p-3 rounded-xl border border-yellow-500/10 bg-yellow-500/5">
                  <span className="text-xl">{icon}</span>
                  <span className="text-white/60 text-sm">{label}</span>
                </div>
              ))}
            </div>

            <div className="flex flex-wrap gap-4">
              <Link to="/about" className="btn-gold px-8 py-4 rounded-xl font-bold inline-flex items-center gap-2">
                Learn More About Us
                <FiArrowRight />
              </Link>
              <a href="tel:+919914542500" className="btn-outline-gold px-8 py-4 rounded-xl font-bold inline-flex items-center gap-2">
                <FaPhone className="w-4 h-4" />
                Call Us Now
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

// ─── Contact CTA ─────────────────────────────────────────────────────────────

function ContactCTA() {
  return (
    <section className="py-12 md:py-20 section-dark">
      <div className="max-w-4xl mx-auto px-4 md:px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="glass-card p-12 rounded-3xl"
          style={{ border: '1px solid rgba(201,168,76,0.2)', background: 'linear-gradient(135deg, rgba(201,168,76,0.08), rgba(10,10,15,0.8))' }}
        >
          <div className="text-5xl mb-5">🏡</div>
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4" style={{ fontFamily: 'Playfair Display, serif' }}>
            Ready to Find Your <span className="text-gold-gradient">Dream Property?</span>
          </h2>
          <p className="text-white/50 mb-8 max-w-xl mx-auto">
            Our expert team is ready to help you find the perfect property. Get a free consultation today and take the first step towards your dream home.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/contact" className="btn-gold px-10 py-4 rounded-xl font-bold text-lg">
              Get Free Consultation
            </Link>
            <a
              href="https://wa.me/919914542500?text=Hi%2C%20I%20am%20interested%20in%20properties%20by%20JK%20Properties."
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 px-10 py-4 rounded-xl border border-green-500/40 text-green-400 font-bold text-lg hover:bg-green-500/10 transition-colors"
            >
              <FaWhatsapp className="w-6 h-6" />
              WhatsApp Us
            </a>
          </div>
          <div className="mt-8 flex flex-wrap justify-center gap-6 text-white/40 text-sm">
            <div className="flex items-center gap-2">
              <MdVerified className="w-4 h-4 text-yellow-500/60" />
              Free Consultation
            </div>
            <div className="flex items-center gap-2">
              <MdVerified className="w-4 h-4 text-yellow-500/60" />
              No Hidden Charges
            </div>
            <div className="flex items-center gap-2">
              <MdVerified className="w-4 h-4 text-yellow-500/60" />
              Quick Response
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

// ─── Gallery Section ─────────────────────────────────────────────────────────

function GallerySection() {
  const galleryImages = [
    { src: "https://images.pexels.com/photos/30781823/pexels-photo-30781823.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=400&w=600", label: "Luxury Villa" },
    { src: "https://images.pexels.com/photos/8135492/pexels-photo-8135492.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=400&w=600", label: "Premium Penthouse" },
    { src: "https://images.pexels.com/photos/7174113/pexels-photo-7174113.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=400&w=600", label: "Modern Interior" },
    { src: "https://images.pexels.com/photos/36771569/pexels-photo-36771569.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=400&w=600", label: "Apartment Complex" },
    { src: "https://images.pexels.com/photos/12522753/pexels-photo-12522753.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=400&w=600", label: "Commercial SCO" },
    { src: "https://images.pexels.com/photos/8143683/pexels-photo-8143683.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=400&w=600", label: "Premium Plot" },
  ];

  return (
    <section className="py-16 md:py-24 section-dark-3 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 md:px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-14"
        >
          <span className="text-yellow-500/70 text-xs uppercase tracking-[0.3em]">Property Gallery</span>
          <h2 className="text-3xl md:text-5xl font-bold text-white mt-3 mb-4" style={{ fontFamily: 'Playfair Display, serif' }}>
            Premium <span className="text-gold-gradient">Listings</span>
          </h2>
          <div className="section-divider mx-auto" />
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-3 md:gap-4">
          {galleryImages.map((img, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
              className={`relative overflow-hidden rounded-xl group cursor-pointer ${
                i === 0 ? 'col-span-2 row-span-2 md:col-span-1 md:row-span-2' : ''
              }`}
              style={{ height: i === 0 ? '360px' : '170px' }}
            >
              <img
                src={img.src}
                alt={img.label}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              <div className="absolute bottom-0 left-0 right-0 p-4 translate-y-4 group-hover:translate-y-0 transition-transform duration-300 opacity-0 group-hover:opacity-100">
                <span className="badge-gold">{img.label}</span>
              </div>
              <div className="absolute top-3 right-3 w-8 h-8 rounded-full bg-yellow-500/20 border border-yellow-500/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                <FiArrowRight className="w-3.5 h-3.5 text-yellow-500" />
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-center mt-10"
        >
          <Link to="/properties" className="btn-outline-gold px-10 py-4 rounded-xl font-bold inline-flex items-center gap-2 group">
            View All Properties
            <FiArrowRight className="group-hover:translate-x-1 transition-transform" />
          </Link>
        </motion.div>
      </div>
    </section>
  );
}

// ─── Main HomePage ────────────────────────────────────────────────────────────

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <SearchFilter />
      <div className="pt-12 md:pt-16">
        <FeaturedProperties />
      </div>
      <EMICalculator />
      <WhyChooseUs />
      <InventorySection />
      <GallerySection />
      <ServicesSection />
      <TestimonialsSection />
      <StatsSection />
      <AboutSection />
      <ContactCTA />
    </>
  );
}
