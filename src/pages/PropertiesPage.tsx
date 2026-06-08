import { useState } from 'react';
import { motion } from 'framer-motion';
import { FiSearch, FiFilter } from 'react-icons/fi';
import PropertyCard from '../components/PropertyCard';
import { featuredProperties, inventoryLocations } from '../data/properties';

export default function PropertiesPage() {
  const [search, setSearch] = useState('');
  const [typeFilter, setTypeFilter] = useState('All');
  const [locationFilter, setLocationFilter] = useState('All');
  const [budgetFilter, setBudgetFilter] = useState('All');
  const [statusFilter, setStatusFilter] = useState('All');

  const types = ['All', 'Flat', 'Villa', 'Independent Floor', 'SCO', 'Plot', 'Commercial'];
  const budgets = ['All', 'Under 50L', '50L - 1Cr', '1Cr - 2Cr', '2Cr+'];
  const statuses = ['All', 'Ready to Move', 'Under Construction', 'Available'];

  const filtered = featuredProperties.filter(p => {
    const matchSearch = !search || p.title.toLowerCase().includes(search.toLowerCase()) ||
      p.location.toLowerCase().includes(search.toLowerCase());
    const matchType = typeFilter === 'All' || p.type === typeFilter;
    const matchLocation = locationFilter === 'All' || p.location.includes(locationFilter);
    const matchStatus = statusFilter === 'All' || p.status === statusFilter;
    const matchBudget = budgetFilter === 'All' ||
      (budgetFilter === 'Under 50L' && p.priceNum < 5000000) ||
      (budgetFilter === '50L - 1Cr' && p.priceNum >= 5000000 && p.priceNum < 10000000) ||
      (budgetFilter === '1Cr - 2Cr' && p.priceNum >= 10000000 && p.priceNum < 20000000) ||
      (budgetFilter === '2Cr+' && p.priceNum >= 20000000);
    return matchSearch && matchType && matchLocation && matchStatus && matchBudget;
  });

  return (
    <div className="min-h-screen section-dark pt-28">
      {/* Hero */}
      <div className="relative py-16 overflow-hidden"
        style={{ background: 'linear-gradient(135deg, #0A0A0F 0%, #111118 100%)' }}>
        <div className="absolute inset-0 pointer-events-none">
          {[...Array(6)].map((_, i) => (
            <div key={i} className="absolute w-1 h-1 rounded-full bg-yellow-500/20"
              style={{ left: `${15 + i * 15}%`, animation: `particleFloat ${6 + i}s linear ${i}s infinite` }} />
          ))}
        </div>
        <div className="max-w-7xl mx-auto px-4 md:px-6 text-center">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <span className="text-yellow-500/70 text-xs uppercase tracking-[0.3em]">JK Properties</span>
            <h1 className="text-4xl md:text-6xl font-bold text-white mt-3 mb-4" style={{ fontFamily: 'Playfair Display, serif' }}>
              All <span className="text-gold-gradient">Properties</span>
            </h1>
            <div className="section-divider mx-auto" />
            <p className="text-white/50 mt-4 max-w-xl mx-auto">
              Browse our extensive portfolio of premium properties across Mohali, Chandigarh & Tricity
            </p>
          </motion.div>
        </div>
      </div>

      {/* Filters */}
      <div className="max-w-7xl mx-auto px-4 md:px-6 py-8">
        <div className="glass-card p-6 rounded-2xl mb-8">
          <div className="flex items-center gap-2 mb-5">
            <FiFilter className="text-yellow-500 w-4 h-4" />
            <span className="text-white font-medium text-sm">Filter Properties</span>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
            <div className="relative sm:col-span-2 lg:col-span-1">
              <FiSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-white/30 w-4 h-4" />
              <input
                type="text"
                placeholder="Search properties..."
                value={search}
                onChange={e => setSearch(e.target.value)}
                className="input-luxury w-full pl-9 pr-4 py-3 text-sm"
              />
            </div>
            {[
              { label: 'Type', value: typeFilter, setter: setTypeFilter, options: types },
              { label: 'Location', value: locationFilter, setter: setLocationFilter, options: ['All', ...inventoryLocations] },
              { label: 'Budget', value: budgetFilter, setter: setBudgetFilter, options: budgets },
              { label: 'Status', value: statusFilter, setter: setStatusFilter, options: statuses },
            ].map(({ label, value, setter, options }) => (
              <select
                key={label}
                value={value}
                onChange={e => setter(e.target.value)}
                className="input-luxury px-4 py-3 text-sm cursor-pointer"
              >
                {options.map(o => (
                  <option key={o} value={o} style={{ background: '#111' }}>{o === 'All' ? `All ${label}s` : o}</option>
                ))}
              </select>
            ))}
          </div>
        </div>

        {/* Results header */}
        <div className="flex items-center justify-between mb-6">
          <p className="text-white/50 text-sm">
            Showing <span className="text-yellow-500 font-semibold">{filtered.length}</span> properties
          </p>
          <button
            onClick={() => { setSearch(''); setTypeFilter('All'); setLocationFilter('All'); setBudgetFilter('All'); setStatusFilter('All'); }}
            className="text-yellow-500/60 text-xs hover:text-yellow-500 transition-colors"
          >
            Clear Filters
          </button>
        </div>

        {/* Grid */}
        {filtered.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map((property, i) => (
              <PropertyCard key={property.id} property={property} index={i} />
            ))}
          </div>
        ) : (
          <div className="text-center py-20">
            <div className="text-6xl mb-4">🔍</div>
            <h3 className="text-white text-xl font-semibold mb-2" style={{ fontFamily: 'Playfair Display, serif' }}>
              No properties found
            </h3>
            <p className="text-white/40 text-sm mb-6">Try adjusting your filters or search terms</p>
            <button
              onClick={() => { setSearch(''); setTypeFilter('All'); setLocationFilter('All'); setBudgetFilter('All'); setStatusFilter('All'); }}
              className="btn-gold px-6 py-3 rounded-xl text-sm font-bold"
            >
              View All Properties
            </button>
          </div>
        )}

        {/* Load more / contact */}
        <div className="text-center mt-12 py-12 glass-card rounded-2xl">
          <h3 className="text-white text-xl font-semibold mb-2" style={{ fontFamily: 'Playfair Display, serif' }}>
            Don't see what you're looking for?
          </h3>
          <p className="text-white/40 text-sm mb-6">Contact us and we'll find the perfect property for you</p>
          <a
            href="https://wa.me/919914542500?text=Hi%2C%20I%20am%20looking%20for%20a%20specific%20property.%20Can%20you%20help?"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-gold px-8 py-4 rounded-xl font-bold inline-block"
          >
            Get Custom Property Recommendations
          </a>
        </div>
      </div>
    </div>
  );
}
