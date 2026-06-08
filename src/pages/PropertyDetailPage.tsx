import { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { FaBed, FaBath, FaRulerCombined, FaMapMarkerAlt, FaWhatsapp, FaPhone, FaStar, FaCheck } from 'react-icons/fa';
import { FiArrowLeft, FiShare2 } from 'react-icons/fi';
import { featuredProperties } from '../data/properties';
import PropertyCard from '../components/PropertyCard';

export default function PropertyDetailPage() {
  const { id } = useParams();
  const [activeImg, setActiveImg] = useState(0);
  const [formData, setFormData] = useState({ name: '', phone: '', message: '' });

  const property = featuredProperties.find(p => p.id === Number(id)) || featuredProperties[0];
  const related = featuredProperties.filter(p => p.id !== property.id && p.type === property.type).slice(0, 3);

  const images = [property.image, ...featuredProperties.slice(0, 4).map(p => p.image)];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const msg = `Hi, I am ${formData.name}. I am interested in ${property.title} at ${property.location} (${property.price}). My phone: ${formData.phone}. ${formData.message}`;
    window.open(`https://wa.me/919914542500?text=${encodeURIComponent(msg)}`, '_blank');
  };

  return (
    <div className="min-h-screen section-dark pt-28">
      {/* Breadcrumb */}
      <div className="max-w-7xl mx-auto px-4 md:px-6 py-6">
        <div className="flex items-center gap-2 text-sm text-white/40">
          <Link to="/" className="hover:text-yellow-500 transition-colors">Home</Link>
          <span>/</span>
          <Link to="/properties" className="hover:text-yellow-500 transition-colors">Properties</Link>
          <span>/</span>
          <span className="text-white/60 truncate">{property.title}</span>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 md:px-6 pb-20">
        {/* Back */}
        <Link to="/properties" className="inline-flex items-center gap-2 text-yellow-500/70 hover:text-yellow-500 text-sm mb-6 transition-colors">
          <FiArrowLeft /> Back to Properties
        </Link>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left: Images + Details */}
          <div className="lg:col-span-2 space-y-6">
            {/* Main image */}
            <div className="relative rounded-2xl overflow-hidden h-80 md:h-[450px] group">
              <img
                src={images[activeImg]}
                alt={property.title}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
              <div className="absolute top-4 left-4 flex gap-2">
                <span className="badge-gold">{property.badge}</span>
                <span className="text-xs px-2 py-1 rounded-full bg-black/60 border border-white/10 text-white/80">
                  {property.status}
                </span>
              </div>
              <button
                onClick={() => navigator.share?.({ title: property.title, url: window.location.href })}
                className="absolute top-4 right-4 w-10 h-10 rounded-full bg-black/60 border border-white/10 flex items-center justify-center text-white hover:border-yellow-500/50 hover:text-yellow-500 transition-all"
              >
                <FiShare2 className="w-4 h-4" />
              </button>
            </div>

            {/* Thumbnail strip */}
            <div className="flex gap-3 overflow-x-auto pb-2">
              {images.slice(0, 5).map((img, i) => (
                <button
                  key={i}
                  onClick={() => setActiveImg(i)}
                  className={`flex-shrink-0 w-20 h-16 rounded-lg overflow-hidden border-2 transition-all ${
                    activeImg === i ? 'border-yellow-500' : 'border-white/10'
                  }`}
                >
                  <img src={img} alt="" className="w-full h-full object-cover" />
                </button>
              ))}
            </div>

            {/* Property info */}
            <div className="glass-card p-7 rounded-2xl">
              <div className="flex items-start justify-between gap-4 mb-4">
                <div>
                  <h1 className="text-2xl md:text-3xl font-bold text-white mb-2" style={{ fontFamily: 'Playfair Display, serif' }}>
                    {property.title}
                  </h1>
                  <div className="flex items-center gap-1.5">
                    <FaMapMarkerAlt className="w-4 h-4 text-yellow-500" />
                    <span className="text-white/60">{property.location}</span>
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-2xl font-bold text-gold-gradient" style={{ fontFamily: 'Playfair Display, serif' }}>
                    {property.price}
                  </div>
                  <div className="text-white/40 text-sm">All Inclusive</div>
                </div>
              </div>

              {/* Stats */}
              <div className="grid grid-cols-3 gap-4 py-5 border-t border-b border-white/5 mb-5">
                {property.bedrooms > 0 && (
                  <div className="text-center">
                    <FaBed className="w-5 h-5 text-yellow-500 mx-auto mb-1" />
                    <div className="text-white font-semibold">{property.bedrooms} BHK</div>
                    <div className="text-white/40 text-xs">Bedrooms</div>
                  </div>
                )}
                {property.bathrooms > 0 && (
                  <div className="text-center">
                    <FaBath className="w-5 h-5 text-yellow-500 mx-auto mb-1" />
                    <div className="text-white font-semibold">{property.bathrooms}</div>
                    <div className="text-white/40 text-xs">Bathrooms</div>
                  </div>
                )}
                <div className="text-center">
                  <FaRulerCombined className="w-5 h-5 text-yellow-500 mx-auto mb-1" />
                  <div className="text-white font-semibold">{property.area}</div>
                  <div className="text-white/40 text-xs">Area</div>
                </div>
              </div>

              <p className="text-white/60 leading-relaxed">{property.description}</p>
            </div>

            {/* Features */}
            <div className="glass-card p-7 rounded-2xl">
              <h2 className="text-xl font-bold text-white mb-5" style={{ fontFamily: 'Playfair Display, serif' }}>
                Property Features
              </h2>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                {[...property.features, 'RERA Approved', 'Bank Loan Available', 'Legal Verified', 'Good Connectivity'].map(f => (
                  <div key={f} className="flex items-center gap-2 p-3 rounded-lg border border-yellow-500/10 bg-yellow-500/5">
                    <FaCheck className="w-3.5 h-3.5 text-yellow-500 flex-shrink-0" />
                    <span className="text-white/60 text-sm">{f}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Location */}
            <div className="glass-card p-7 rounded-2xl">
              <h2 className="text-xl font-bold text-white mb-5" style={{ fontFamily: 'Playfair Display, serif' }}>Location</h2>
              <div className="map-container h-56">
                <iframe
                  src={`https://maps.google.com/maps?q=${encodeURIComponent(property.location + ', Mohali, Punjab')}&t=&z=14&ie=UTF8&iwloc=&output=embed`}
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  loading="lazy"
                  title="Property Location"
                />
              </div>
            </div>
          </div>

          {/* Right: Inquiry form */}
          <div className="space-y-6">
            {/* Quick contact */}
            <div className="glass-card p-6 rounded-2xl sticky top-28">
              <div className="text-center mb-5 pb-5 border-b border-white/5">
                <div className="text-2xl font-bold text-gold-gradient mb-1" style={{ fontFamily: 'Playfair Display, serif' }}>
                  {property.price}
                </div>
                <div className="flex items-center justify-center gap-1 text-yellow-500/60 text-sm">
                  <FaStar className="w-3.5 h-3.5" />
                  <span>Premium Property by JK Properties</span>
                </div>
              </div>

              <form onSubmit={handleSubmit} className="space-y-4 mb-5">
                <input
                  type="text"
                  placeholder="Your Full Name"
                  value={formData.name}
                  onChange={e => setFormData(p => ({ ...p, name: e.target.value }))}
                  className="input-luxury w-full px-4 py-3 text-sm"
                  required
                />
                <input
                  type="tel"
                  placeholder="Phone Number"
                  value={formData.phone}
                  onChange={e => setFormData(p => ({ ...p, phone: e.target.value }))}
                  className="input-luxury w-full px-4 py-3 text-sm"
                  required
                />
                <textarea
                  placeholder="I am interested in this property..."
                  value={formData.message}
                  onChange={e => setFormData(p => ({ ...p, message: e.target.value }))}
                  className="input-luxury w-full px-4 py-3 text-sm resize-none"
                  rows={3}
                />
                <button type="submit" className="btn-gold w-full py-4 rounded-xl font-bold text-sm">
                  Send Inquiry via WhatsApp
                </button>
              </form>

              <div className="grid grid-cols-2 gap-3">
                <a
                  href="tel:+919914542500"
                  className="flex items-center justify-center gap-2 py-3 rounded-xl border border-white/10 text-white/60 text-sm hover:border-yellow-500/30 hover:text-yellow-500 transition-all"
                >
                  <FaPhone className="w-3.5 h-3.5" /> Call
                </a>
                <a
                  href="https://wa.me/919914542500"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 py-3 rounded-xl border border-green-500/30 text-green-400 text-sm hover:bg-green-500/10 transition-all"
                >
                  <FaWhatsapp className="w-3.5 h-3.5" /> WhatsApp
                </a>
              </div>

              {/* Trust indicators */}
              <div className="mt-5 pt-5 border-t border-white/5 space-y-3">
                {['No Brokerage on Selected Properties', 'Legal & RERA Verified', 'Free Site Visit', 'Bank Loan Assistance'].map(t => (
                  <div key={t} className="flex items-center gap-2 text-xs text-white/40">
                    <FaCheck className="w-3 h-3 text-yellow-500/60" />
                    {t}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Related */}
        {related.length > 0 && (
          <div className="mt-16">
            <h2 className="text-2xl font-bold text-white mb-8" style={{ fontFamily: 'Playfair Display, serif' }}>
              Similar <span className="text-gold-gradient">Properties</span>
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {related.map((p, i) => <PropertyCard key={p.id} property={p} index={i} />)}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
