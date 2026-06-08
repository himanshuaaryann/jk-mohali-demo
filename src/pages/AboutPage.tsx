import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { useInView } from 'react-intersection-observer';
import CountUp from 'react-countup';
import { FaPhone, FaMapMarkerAlt, FaWhatsapp, FaStar, FaCheck } from 'react-icons/fa';
import { stats } from '../data/properties';

export default function AboutPage() {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.3 });

  const team = [
    { name: 'Jagdeep Kumar', role: 'Founder & MD', since: '2006', avatar: 'JK', expertise: 'Commercial & Residential' },
    { name: 'Sukhpreet Singh', role: 'Senior Property Advisor', since: '2010', avatar: 'SS', expertise: 'Luxury Villas & Plots' },
    { name: 'Maninder Kaur', role: 'Customer Relations Head', since: '2014', avatar: 'MK', expertise: 'Client Experience' },
    { name: 'Arjun Sharma', role: 'Legal & Documentation', since: '2012', avatar: 'AS', expertise: 'Property Law & RERA' },
  ];

  const milestones = [
    { year: '2006', title: 'Founded', desc: 'JK Properties established in Sector 70, Mohali' },
    { year: '2010', title: 'Expansion', desc: 'Extended coverage to Chandigarh & Zirakpur' },
    { year: '2015', title: '1000+ Deals', desc: 'Crossed 1000 successful property transactions' },
    { year: '2018', title: 'Commercial Focus', desc: 'Launched dedicated commercial property division' },
    { year: '2020', title: 'Digital Growth', desc: 'Launched online property platform & virtual tours' },
    { year: '2024', title: '2500+ Properties', desc: 'Trusted by 3000+ happy families & investors' },
  ];

  return (
    <div className="min-h-screen section-dark pt-28">
      {/* Hero */}
      <div className="relative py-16 overflow-hidden" style={{ background: 'linear-gradient(135deg, #0D0D15 0%, #111118 100%)' }}>
        <div className="max-w-7xl mx-auto px-4 md:px-6 text-center">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <span className="text-yellow-500/70 text-xs uppercase tracking-[0.3em]">Our Story</span>
            <h1 className="text-4xl md:text-6xl font-bold text-white mt-3 mb-4" style={{ fontFamily: 'Playfair Display, serif' }}>
              About <span className="text-gold-gradient">JK Properties</span>
            </h1>
            <div className="section-divider mx-auto" />
            <p className="text-white/50 mt-4 max-w-2xl mx-auto">
              18+ years of trust, transparency & excellence in real estate across Mohali, Chandigarh & Tricity
            </p>
          </motion.div>
        </div>
      </div>

      {/* Story */}
      <section className="py-20 max-w-7xl mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <motion.div initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
            <div className="relative rounded-2xl overflow-hidden">
              <img
                src="https://images.pexels.com/photos/3071587/pexels-photo-3071587.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=600&w=700"
                alt="JK Properties Building"
                className="w-full h-[450px] object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
              <div className="absolute bottom-5 left-5 glass-card-dark px-5 py-3 rounded-xl">
                <div className="flex items-center gap-2">
                  <div className="flex">
                    {[...Array(5)].map((_, i) => <FaStar key={i} className="w-3 h-3 text-yellow-500" />)}
                  </div>
                  <span className="text-white/60 text-xs">Rated #1 in Mohali</span>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
            <span className="text-yellow-500/70 text-xs uppercase tracking-[0.3em]">Who We Are</span>
            <h2 className="text-3xl md:text-4xl font-bold text-white mt-3 mb-6" style={{ fontFamily: 'Playfair Display, serif' }}>
              Mohali's Most Trusted <span className="text-gold-gradient">Real Estate Partner</span>
            </h2>
            <p className="text-white/60 leading-relaxed mb-4">
              Founded in 2006 by a team of passionate real estate professionals, JK Properties started with a simple mission: to make property buying and selling transparent, trustworthy, and hassle-free.
            </p>
            <p className="text-white/60 leading-relaxed mb-4">
              Located at SCO 678, 3rd Floor, Sector 70, Mohali, we have built an unmatched reputation over 18+ years by prioritizing our clients' interests above everything else. Today, we are proud to have served 3000+ happy families and investors.
            </p>
            <p className="text-white/60 leading-relaxed mb-8">
              Our team of expert consultants has deep knowledge of the Mohali, Chandigarh, Zirakpur, Kharar, Aerocity, and New Chandigarh markets. We specialize in residential flats, villas, independent floors, commercial SCOs, and investment plots.
            </p>

            <div className="grid grid-cols-2 gap-3 mb-8">
              {['RERA Compliant Agency', 'Legal Property Verification', 'Bank Loan Tie-ups', 'NRI Services Available',
                'Free Site Visits', 'End-to-End Support'].map(f => (
                <div key={f} className="flex items-center gap-2 text-sm text-white/60">
                  <FaCheck className="w-3.5 h-3.5 text-yellow-500 flex-shrink-0" />
                  {f}
                </div>
              ))}
            </div>

            <div className="flex gap-4">
              <Link to="/contact" className="btn-gold px-6 py-3.5 rounded-xl font-bold text-sm">Free Consultation</Link>
              <a href="tel:+919914542500" className="btn-outline-gold px-6 py-3.5 rounded-xl font-bold text-sm flex items-center gap-2">
                <FaPhone /> Call Now
              </a>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-16 section-dark-2" ref={ref}>
        <div className="max-w-6xl mx-auto px-4 md:px-6">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {stats.map((stat, i) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.15 }}
                className="text-center p-6 glass-card rounded-2xl"
              >
                <div className="text-3xl md:text-4xl font-bold stat-number mb-2" style={{ fontFamily: 'Playfair Display, serif' }}>
                  {stat.prefix}
                  {inView ? <CountUp end={stat.value} duration={2.5} separator="," /> : '0'}
                  {stat.suffix}
                </div>
                <div className="text-white/50 text-sm">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-20 max-w-4xl mx-auto px-4 md:px-6">
        <div className="text-center mb-14">
          <span className="text-yellow-500/70 text-xs uppercase tracking-[0.3em]">Our Journey</span>
          <h2 className="text-3xl md:text-4xl font-bold text-white mt-3 mb-4" style={{ fontFamily: 'Playfair Display, serif' }}>
            18 Years of <span className="text-gold-gradient">Excellence</span>
          </h2>
          <div className="section-divider mx-auto" />
        </div>
        <div className="space-y-6">
          {milestones.map((m, i) => (
            <motion.div
              key={m.year}
              initial={{ opacity: 0, x: i % 2 === 0 ? -30 : 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="flex gap-5 items-start"
            >
              <div className="flex-shrink-0 w-16 h-16 rounded-xl flex items-center justify-center text-black font-bold text-sm"
                style={{ background: 'linear-gradient(135deg, #C9A84C, #E8C97A)' }}>
                {m.year}
              </div>
              <div className="flex-1 glass-card p-5 rounded-xl">
                <h3 className="text-white font-semibold mb-1" style={{ fontFamily: 'Playfair Display, serif' }}>{m.title}</h3>
                <p className="text-white/50 text-sm">{m.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Team */}
      <section className="py-20 section-dark-2">
        <div className="max-w-7xl mx-auto px-4 md:px-6">
          <div className="text-center mb-14">
            <span className="text-yellow-500/70 text-xs uppercase tracking-[0.3em]">Expert Team</span>
            <h2 className="text-3xl md:text-4xl font-bold text-white mt-3 mb-4" style={{ fontFamily: 'Playfair Display, serif' }}>
              Meet Our <span className="text-gold-gradient">Experts</span>
            </h2>
            <div className="section-divider mx-auto" />
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {team.map((member, i) => (
              <motion.div
                key={member.name}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="glass-card p-6 rounded-2xl text-center group hover:-translate-y-2 hover:border-yellow-500/30 transition-all"
              >
                <div className="w-16 h-16 rounded-full mx-auto mb-4 flex items-center justify-center text-black font-bold text-xl"
                  style={{ background: 'linear-gradient(135deg, #C9A84C, #E8C97A)' }}>
                  {member.avatar}
                </div>
                <h3 className="text-white font-semibold mb-1" style={{ fontFamily: 'Playfair Display, serif' }}>{member.name}</h3>
                <p className="text-yellow-500/70 text-sm mb-1">{member.role}</p>
                <p className="text-white/40 text-xs mb-3">Since {member.since}</p>
                <span className="text-xs px-3 py-1 rounded-full border border-yellow-500/20 text-yellow-500/60">{member.expertise}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Office & Contact */}
      <section className="py-20 section-dark">
        <div className="max-w-4xl mx-auto px-4 md:px-6">
          <div className="glass-card p-10 rounded-3xl text-center">
            <h2 className="text-3xl font-bold text-white mb-4" style={{ fontFamily: 'Playfair Display, serif' }}>
              Visit Our <span className="text-gold-gradient">Office</span>
            </h2>
            <div className="flex flex-col md:flex-row gap-4 justify-center items-center mb-8">
              <div className="flex items-start gap-3 text-left">
                <FaMapMarkerAlt className="w-5 h-5 text-yellow-500 mt-0.5 flex-shrink-0" />
                <div>
                  <p className="text-white/70 text-sm">SCO 678, 3rd Floor, Near Petrol Pump</p>
                  <p className="text-white/70 text-sm">Sector 70, Mohali (SAS Nagar), Punjab 160071</p>
                </div>
              </div>
            </div>
            <div className="map-container h-56 mb-8">
              <iframe
                src="https://maps.google.com/maps?q=SCO+678+Sector+70+Mohali+Punjab&t=&z=16&ie=UTF8&iwloc=&output=embed"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                loading="lazy"
                title="JK Properties Office Location"
              />
            </div>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a href="tel:+919914542500" className="btn-gold px-8 py-4 rounded-xl font-bold inline-flex items-center gap-2">
                <FaPhone /> +91 99145 42500
              </a>
              <a href="https://wa.me/919914542500" target="_blank" rel="noopener noreferrer"
                className="flex items-center gap-2 px-8 py-4 rounded-xl border border-green-500/30 text-green-400 font-bold hover:bg-green-500/10 transition-colors">
                <FaWhatsapp /> WhatsApp Us
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
