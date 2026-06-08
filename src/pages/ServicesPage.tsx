import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { FaCheck, FaWhatsapp, FaPhone } from 'react-icons/fa';
import { services } from '../data/properties';

export default function ServicesPage() {
  const processSteps = [
    { step: '01', title: 'Free Consultation', desc: 'Schedule a call or visit with our expert advisors. Share your requirements and budget.' },
    { step: '02', title: 'Property Shortlisting', desc: 'We curate a personalized list of properties matching your exact requirements.' },
    { step: '03', title: 'Site Visits', desc: 'Accompanied site visits to shortlisted properties with expert insights and guidance.' },
    { step: '04', title: 'Legal Verification', desc: 'Comprehensive legal due diligence, title verification, and RERA compliance check.' },
    { step: '05', title: 'Deal Finalization', desc: 'Expert negotiation support to get you the best price and deal terms.' },
    { step: '06', title: 'Documentation & Registry', desc: 'End-to-end documentation, bank loan assistance, and registry support.' },
  ];

  return (
    <div className="min-h-screen section-dark pt-28">
      {/* Hero */}
      <div className="relative py-16 overflow-hidden" style={{ background: 'linear-gradient(135deg, #0D0D15, #111118)' }}>
        <div className="max-w-7xl mx-auto px-4 md:px-6 text-center">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <span className="text-yellow-500/70 text-xs uppercase tracking-[0.3em]">What We Do</span>
            <h1 className="text-4xl md:text-6xl font-bold text-white mt-3 mb-4" style={{ fontFamily: 'Playfair Display, serif' }}>
              Our <span className="text-gold-gradient">Services</span>
            </h1>
            <div className="section-divider mx-auto" />
            <p className="text-white/50 mt-4 max-w-xl mx-auto">
              Comprehensive real estate services tailored to your needs with 18+ years of expertise
            </p>
          </motion.div>
        </div>
      </div>

      {/* Services Grid */}
      <section className="py-20 max-w-7xl mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {services.map((service, i) => (
            <motion.div
              key={service.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="glass-card p-8 rounded-2xl group hover:border-yellow-500/30 transition-all hover:-translate-y-1"
            >
              <div className="flex items-start gap-5">
                <div className="text-5xl flex-shrink-0">{service.icon}</div>
                <div className="flex-1">
                  <h3 className="text-xl font-bold text-white mb-3" style={{ fontFamily: 'Playfair Display, serif' }}>
                    {service.title}
                  </h3>
                  <p className="text-white/50 text-sm leading-relaxed mb-5">{service.description}</p>
                  <div className="grid grid-cols-2 gap-2">
                    {service.features.map(f => (
                      <div key={f} className="flex items-center gap-2 text-sm text-white/50">
                        <FaCheck className="w-3 h-3 text-yellow-500/60 flex-shrink-0" />
                        {f}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
              <div className="mt-6 pt-5 border-t border-white/5 flex gap-3">
                <Link to="/contact" className="flex-1 btn-gold py-3 rounded-xl text-sm font-bold text-center">
                  Get Started
                </Link>
                <a
                  href={`https://wa.me/919914542500?text=Hi%2C%20I%20am%20interested%20in%20your%20${encodeURIComponent(service.title)}%20service.`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 px-5 py-3 rounded-xl border border-green-500/30 text-green-400 text-sm hover:bg-green-500/10 transition-colors"
                >
                  <FaWhatsapp /> WhatsApp
                </a>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Process */}
      <section className="py-20 section-dark-2">
        <div className="max-w-5xl mx-auto px-4 md:px-6">
          <div className="text-center mb-14">
            <span className="text-yellow-500/70 text-xs uppercase tracking-[0.3em]">How We Work</span>
            <h2 className="text-3xl md:text-4xl font-bold text-white mt-3 mb-4" style={{ fontFamily: 'Playfair Display, serif' }}>
              Our <span className="text-gold-gradient">Simple Process</span>
            </h2>
            <div className="section-divider mx-auto" />
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {processSteps.map((step, i) => (
              <motion.div
                key={step.step}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="glass-card p-6 rounded-2xl relative overflow-hidden group hover:border-yellow-500/30 transition-all"
              >
                <div className="text-6xl font-black text-yellow-500/5 absolute -top-2 -right-2 group-hover:text-yellow-500/10 transition-colors"
                  style={{ fontFamily: 'Playfair Display, serif' }}>{step.step}</div>
                <div className="relative z-10">
                  <div className="text-yellow-500 text-sm font-bold mb-3 uppercase tracking-wider">Step {step.step}</div>
                  <h3 className="text-white font-semibold text-lg mb-3" style={{ fontFamily: 'Playfair Display, serif' }}>{step.title}</h3>
                  <p className="text-white/50 text-sm leading-relaxed">{step.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 section-dark">
        <div className="max-w-3xl mx-auto px-4 md:px-6 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="glass-card p-10 rounded-3xl"
            style={{ border: '1px solid rgba(201,168,76,0.2)' }}
          >
            <h2 className="text-3xl font-bold text-white mb-4" style={{ fontFamily: 'Playfair Display, serif' }}>
              Ready to <span className="text-gold-gradient">Get Started?</span>
            </h2>
            <p className="text-white/50 mb-8">Contact our expert team today for a free consultation</p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a href="tel:+919914542500" className="btn-gold px-8 py-4 rounded-xl font-bold inline-flex items-center gap-2">
                <FaPhone /> Call +91 99145 42500
              </a>
              <a href="https://wa.me/919914542500" target="_blank" rel="noopener noreferrer"
                className="flex items-center gap-2 justify-center px-8 py-4 rounded-xl border border-green-500/30 text-green-400 font-bold hover:bg-green-500/10 transition-colors">
                <FaWhatsapp /> WhatsApp Us
              </a>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
