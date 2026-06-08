import { useState } from 'react';
import { motion } from 'framer-motion';
import { FaBed, FaBath, FaRulerCombined, FaMapMarkerAlt, FaWhatsapp, FaPhone } from 'react-icons/fa';
import { Link } from 'react-router-dom';

interface Property {
  id: number;
  title: string;
  location: string;
  price: string;
  type: string;
  bedrooms: number;
  bathrooms: number;
  area: string;
  status: string;
  badge: string;
  image: string;
  features: string[];
  description: string;
}

interface PropertyCardProps {
  property: Property;
  index?: number;
}

export default function PropertyCard({ property, index = 0 }: PropertyCardProps) {
  const [imageLoaded, setImageLoaded] = useState(false);
  const [inquiryOpen, setInquiryOpen] = useState(false);

  const statusColor = {
    'Ready to Move': 'text-green-400 border-green-400/30 bg-green-400/10',
    'Under Construction': 'text-yellow-400 border-yellow-400/30 bg-yellow-400/10',
    'Available': 'text-blue-400 border-blue-400/30 bg-blue-400/10',
  }[property.status] || 'text-white/60 border-white/20 bg-white/5';

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      className="property-card glass-card overflow-hidden group"
    >
      {/* Image */}
      <div className="relative h-56 overflow-hidden">
        {!imageLoaded && (
          <div className="absolute inset-0 bg-white/5 shimmer" />
        )}
        <img
          src={property.image}
          alt={property.title}
          className={`w-full h-full object-cover transition-all duration-700 group-hover:scale-110 ${imageLoaded ? 'opacity-100' : 'opacity-0'}`}
          onLoad={() => setImageLoaded(true)}
        />
        <div className="absolute inset-0 img-overlay" />

        {/* Badges */}
        <div className="absolute top-3 left-3 flex gap-2">
          <span className="badge-gold">{property.badge}</span>
        </div>
        <div className="absolute top-3 right-3">
          <span className={`text-xs px-2 py-1 rounded-full border font-medium ${statusColor}`}>
            {property.status}
          </span>
        </div>

        {/* Type badge */}
        <div className="absolute bottom-3 left-3">
          <span className="text-xs px-3 py-1 rounded-full bg-black/60 border border-white/10 text-white/80">
            {property.type}
          </span>
        </div>

        {/* Price overlay */}
        <div className="absolute bottom-3 right-3">
          <span className="text-lg font-bold text-gold-gradient" style={{ fontFamily: 'Playfair Display, serif' }}>
            {property.price}
          </span>
        </div>
      </div>

      {/* Content */}
      <div className="p-5">
        <h3 className="text-white font-semibold text-lg mb-1 group-hover:text-yellow-500 transition-colors"
          style={{ fontFamily: 'Playfair Display, serif' }}>
          {property.title}
        </h3>

        <div className="flex items-center gap-1.5 mb-4">
          <FaMapMarkerAlt className="w-3.5 h-3.5 text-yellow-500/70" />
          <span className="text-white/50 text-sm">{property.location}</span>
        </div>

        {/* Stats */}
        <div className="flex items-center gap-4 mb-4 pb-4 border-b border-white/5">
          {property.bedrooms > 0 && (
            <div className="flex items-center gap-1.5">
              <FaBed className="w-3.5 h-3.5 text-yellow-500/60" />
              <span className="text-white/60 text-sm">{property.bedrooms} BHK</span>
            </div>
          )}
          {property.bathrooms > 0 && (
            <div className="flex items-center gap-1.5">
              <FaBath className="w-3.5 h-3.5 text-yellow-500/60" />
              <span className="text-white/60 text-sm">{property.bathrooms} Bath</span>
            </div>
          )}
          <div className="flex items-center gap-1.5">
            <FaRulerCombined className="w-3.5 h-3.5 text-yellow-500/60" />
            <span className="text-white/60 text-sm">{property.area}</span>
          </div>
        </div>

        {/* Features */}
        <div className="flex flex-wrap gap-1.5 mb-5">
          {property.features.slice(0, 3).map((f) => (
            <span key={f} className="text-xs px-2.5 py-1 rounded-full border border-yellow-500/15 text-yellow-500/70 bg-yellow-500/5">
              {f}
            </span>
          ))}
        </div>

        {/* Actions */}
        <div className="flex gap-2">
          <Link
            to={`/properties/${property.id}`}
            className="flex-1 py-2.5 rounded-lg border border-yellow-500/30 text-yellow-500 text-sm font-medium text-center hover:bg-yellow-500/10 transition-colors"
          >
            View Details
          </Link>
          <button
            onClick={() => setInquiryOpen(true)}
            className="flex-1 btn-gold py-2.5 rounded-lg text-sm font-bold"
          >
            Inquire Now
          </button>
        </div>
      </div>

      {/* Quick inquiry modal */}
      {inquiryOpen && (
        <div className="fixed inset-0 z-[200] flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm" onClick={() => setInquiryOpen(false)}>
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="glass-card-dark p-6 rounded-2xl w-full max-w-md"
            onClick={(e) => e.stopPropagation()}
          >
            <h3 className="text-xl font-bold text-white mb-1" style={{ fontFamily: 'Playfair Display, serif' }}>
              Inquire About Property
            </h3>
            <p className="text-yellow-500 text-sm mb-5">{property.title} — {property.price}</p>
            <div className="space-y-3 mb-5">
              <input className="input-luxury w-full px-4 py-3 text-sm" placeholder="Your Name" />
              <input className="input-luxury w-full px-4 py-3 text-sm" type="tel" placeholder="Phone Number" />
              <textarea className="input-luxury w-full px-4 py-3 text-sm resize-none" rows={3}
                placeholder="I am interested in this property. Please call me back." />
            </div>
            <div className="flex gap-3">
              <a
                href={`https://wa.me/919914542500?text=Hi%2C%20I%20am%20interested%20in%20${encodeURIComponent(property.title)}%20at%20${encodeURIComponent(property.location)}%20priced%20at%20${encodeURIComponent(property.price)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 flex-1 py-3 rounded-lg bg-green-500/20 border border-green-500/30 text-green-400 text-sm font-medium hover:bg-green-500/30 transition-colors"
              >
                <FaWhatsapp /> WhatsApp
              </a>
              <a
                href="tel:+919914542500"
                className="flex items-center justify-center gap-2 flex-1 py-3 rounded-lg btn-gold text-sm font-bold"
              >
                <FaPhone /> Call Now
              </a>
            </div>
            <button onClick={() => setInquiryOpen(false)} className="w-full mt-3 py-2 text-white/40 text-xs hover:text-white/60 transition-colors">
              Close
            </button>
          </motion.div>
        </div>
      )}
    </motion.div>
  );
}
