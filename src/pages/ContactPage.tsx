import { useState } from 'react';
import { motion } from 'framer-motion';
import { FaWhatsapp, FaPhone, FaMapMarkerAlt, FaCheck } from 'react-icons/fa';
import { FiMail, FiClock, FiSend } from 'react-icons/fi';
import toast, { Toaster } from 'react-hot-toast';

export default function ContactPage() {
  const [form, setForm] = useState({
    name: '', phone: '', email: '', propertyType: '', budget: '', message: ''
  });
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);

    // Simulate sending
    await new Promise(r => setTimeout(r, 1000));

    const msg = `New Lead from JK Properties Website:%0A%0AName: ${form.name}%0APhone: ${form.phone}%0AEmail: ${form.email}%0AProperty Type: ${form.propertyType}%0ABudget: ${form.budget}%0AMessage: ${form.message}`;
    window.open(`https://wa.me/919914542500?text=${msg}`, '_blank');

    setSubmitting(false);
    setSubmitted(true);
    toast.success('Inquiry sent! We\'ll contact you soon.', {
      style: { background: '#1A1A24', color: '#fff', border: '1px solid rgba(201,168,76,0.3)' }
    });
  };

  const contactInfo = [
    {
      icon: <FaMapMarkerAlt className="w-5 h-5" />,
      title: 'Office Address',
      lines: ['SCO 678, 3rd Floor, Near Petrol Pump,', 'Sector 70, Mohali (SAS Nagar),', 'Punjab 160071'],
      link: 'https://maps.google.com/?q=SCO+678+Sector+70+Mohali',
      color: 'text-yellow-500'
    },
    {
      icon: <FaPhone className="w-5 h-5" />,
      title: 'Phone & WhatsApp',
      lines: ['+91 99145 42500'],
      link: 'tel:+919914542500',
      color: 'text-yellow-500'
    },
    {
      icon: <FiMail className="w-5 h-5" />,
      title: 'Email',
      lines: ['info@jkproperties.in'],
      link: 'mailto:info@jkproperties.in',
      color: 'text-yellow-500'
    },
    {
      icon: <FiClock className="w-5 h-5" />,
      title: 'Office Hours',
      lines: ['Mon – Sat: 9:00 AM – 7:00 PM', 'Sunday: By Appointment'],
      link: null,
      color: 'text-yellow-500'
    },
  ];

  return (
    <div className="min-h-screen section-dark pt-28">
      <Toaster position="top-right" />

      {/* Hero */}
      <div className="py-16" style={{ background: 'linear-gradient(135deg, #0D0D15, #111118)' }}>
        <div className="max-w-7xl mx-auto px-4 md:px-6 text-center">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <span className="text-yellow-500/70 text-xs uppercase tracking-[0.3em]">Get In Touch</span>
            <h1 className="text-4xl md:text-6xl font-bold text-white mt-3 mb-4" style={{ fontFamily: 'Playfair Display, serif' }}>
              Contact <span className="text-gold-gradient">Us</span>
            </h1>
            <div className="section-divider mx-auto" />
            <p className="text-white/50 mt-4 max-w-xl mx-auto">
              Speak with our experts today. Free consultation, no obligation.
            </p>
          </motion.div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 md:px-6 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
          {/* Contact Info */}
          <div className="space-y-5">
            {contactInfo.map((info, i) => (
              <motion.div
                key={info.title}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.1 }}
                className="glass-card p-6 rounded-2xl"
              >
                <div className={`${info.color} mb-3`}>{info.icon}</div>
                <h3 className="text-white font-semibold mb-2 text-sm">{info.title}</h3>
                {info.lines.map((line, j) => (
                  info.link && j === 0 ? (
                    <a key={j} href={info.link} target={info.link.startsWith('http') ? '_blank' : undefined}
                      rel="noopener noreferrer"
                      className="text-white/50 text-sm hover:text-yellow-500 transition-colors block">
                      {line}
                    </a>
                  ) : (
                    <p key={j} className="text-white/50 text-sm">{line}</p>
                  )
                ))}
              </motion.div>
            ))}

            {/* Quick contact buttons */}
            <div className="space-y-3">
              <a href="tel:+919914542500"
                className="flex items-center justify-center gap-3 w-full py-4 rounded-xl btn-gold font-bold">
                <FaPhone /> Call +91 99145 42500
              </a>
              <a href="https://wa.me/919914542500?text=Hi%20JK%20Properties%2C%20I%20need%20help%20with%20a%20property."
                target="_blank" rel="noopener noreferrer"
                className="flex items-center justify-center gap-3 w-full py-4 rounded-xl border border-green-500/40 text-green-400 font-bold hover:bg-green-500/10 transition-colors">
                <FaWhatsapp className="w-5 h-5" /> Chat on WhatsApp
              </a>
            </div>
          </div>

          {/* Form */}
          <div className="lg:col-span-2">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="glass-card p-8 rounded-2xl"
            >
              {submitted ? (
                <div className="text-center py-12">
                  <div className="w-20 h-20 rounded-full bg-yellow-500/20 border-2 border-yellow-500 flex items-center justify-center mx-auto mb-6">
                    <FaCheck className="w-8 h-8 text-yellow-500" />
                  </div>
                  <h3 className="text-2xl font-bold text-white mb-3" style={{ fontFamily: 'Playfair Display, serif' }}>
                    Inquiry Sent Successfully!
                  </h3>
                  <p className="text-white/50 mb-8">Our team will contact you within 24 hours</p>
                  <button onClick={() => setSubmitted(false)} className="btn-outline-gold px-8 py-3.5 rounded-xl font-bold text-sm">
                    Submit Another Inquiry
                  </button>
                </div>
              ) : (
                <>
                  <h2 className="text-2xl font-bold text-white mb-2" style={{ fontFamily: 'Playfair Display, serif' }}>
                    Send Us an Inquiry
                  </h2>
                  <p className="text-white/40 text-sm mb-8">Fill the form and we'll get back to you within hours</p>

                  <form onSubmit={handleSubmit} className="space-y-5">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                      <div>
                        <label className="text-white/50 text-xs mb-1.5 block uppercase tracking-wider">Full Name *</label>
                        <input type="text" required placeholder="Your full name"
                          value={form.name} onChange={e => setForm(p => ({ ...p, name: e.target.value }))}
                          className="input-luxury w-full px-4 py-3 text-sm" />
                      </div>
                      <div>
                        <label className="text-white/50 text-xs mb-1.5 block uppercase tracking-wider">Phone Number *</label>
                        <input type="tel" required placeholder="+91 XXXXX XXXXX"
                          value={form.phone} onChange={e => setForm(p => ({ ...p, phone: e.target.value }))}
                          className="input-luxury w-full px-4 py-3 text-sm" />
                      </div>
                    </div>

                    <div>
                      <label className="text-white/50 text-xs mb-1.5 block uppercase tracking-wider">Email Address</label>
                      <input type="email" placeholder="your@email.com"
                        value={form.email} onChange={e => setForm(p => ({ ...p, email: e.target.value }))}
                        className="input-luxury w-full px-4 py-3 text-sm" />
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                      <div>
                        <label className="text-white/50 text-xs mb-1.5 block uppercase tracking-wider">Property Type</label>
                        <select value={form.propertyType} onChange={e => setForm(p => ({ ...p, propertyType: e.target.value }))}
                          className="input-luxury w-full px-4 py-3 text-sm cursor-pointer">
                          <option value="" style={{ background: '#111' }}>Select Type</option>
                          {['Flat', 'Villa', 'Independent Floor', 'SCO', 'Plot', 'Commercial', 'Investment'].map(t => (
                            <option key={t} value={t} style={{ background: '#111' }}>{t}</option>
                          ))}
                        </select>
                      </div>
                      <div>
                        <label className="text-white/50 text-xs mb-1.5 block uppercase tracking-wider">Budget</label>
                        <select value={form.budget} onChange={e => setForm(p => ({ ...p, budget: e.target.value }))}
                          className="input-luxury w-full px-4 py-3 text-sm cursor-pointer">
                          <option value="" style={{ background: '#111' }}>Select Budget</option>
                          {['Under 50L', '50L - 1Cr', '1Cr - 2Cr', '2Cr - 5Cr', '5Cr+', 'Open to Discussion'].map(b => (
                            <option key={b} value={b} style={{ background: '#111' }}>{b}</option>
                          ))}
                        </select>
                      </div>
                    </div>

                    <div>
                      <label className="text-white/50 text-xs mb-1.5 block uppercase tracking-wider">Message</label>
                      <textarea placeholder="Tell us about your requirements..."
                        value={form.message} onChange={e => setForm(p => ({ ...p, message: e.target.value }))}
                        className="input-luxury w-full px-4 py-3 text-sm resize-none" rows={4} />
                    </div>

                    <button type="submit" disabled={submitting}
                      className="btn-gold w-full py-4 rounded-xl font-bold text-base flex items-center justify-center gap-2 disabled:opacity-70">
                      {submitting ? (
                        <><div className="w-4 h-4 border-2 border-black/30 border-t-black rounded-full animate-spin" />Sending...</>
                      ) : (
                        <><FiSend /> Send Inquiry via WhatsApp</>
                      )}
                    </button>

                    <p className="text-white/30 text-xs text-center">
                      By submitting, you agree to be contacted by JK Properties. No spam, ever.
                    </p>
                  </form>
                </>
              )}
            </motion.div>
          </div>
        </div>

        {/* Map */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-12"
        >
          <h2 className="text-2xl font-bold text-white mb-6" style={{ fontFamily: 'Playfair Display, serif' }}>
            Find Us on <span className="text-gold-gradient">Map</span>
          </h2>
          <div className="map-container" style={{ height: '400px' }}>
            <iframe
              src="https://maps.google.com/maps?q=Sector+70+Mohali+Punjab+160071&t=&z=15&ie=UTF8&iwloc=&output=embed"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              loading="lazy"
              title="JK Properties Office - Sector 70, Mohali"
            />
          </div>
          <div className="flex flex-col sm:flex-row gap-4 mt-4">
            <a
              href="https://maps.google.com/?q=SCO+678+Sector+70+Mohali+Punjab"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 px-6 py-3 rounded-xl border border-yellow-500/30 text-yellow-500 text-sm font-medium hover:bg-yellow-500/10 transition-colors"
            >
              <FaMapMarkerAlt /> Get Directions
            </a>
            <a
              href="https://wa.me/919914542500?text=Hi%2C%20I%20want%20to%20visit%20your%20office.%20Please%20confirm%20the%20address."
              target="_blank" rel="noopener noreferrer"
              className="flex items-center gap-2 px-6 py-3 rounded-xl border border-green-500/30 text-green-400 text-sm font-medium hover:bg-green-500/10 transition-colors"
            >
              <FaWhatsapp /> Confirm Visit on WhatsApp
            </a>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
