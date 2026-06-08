import { useState } from 'react';
import { motion } from 'framer-motion';
import { FaPhone, FaCheck } from 'react-icons/fa';

export default function EMIPage() {
  const [loanAmount, setLoanAmount] = useState(5000000);
  const [interestRate, setInterestRate] = useState(8.5);
  const [tenure, setTenure] = useState(20);
  const [formData, setFormData] = useState({ name: '', phone: '' });

  const calculateEMI = () => {
    const r = interestRate / 12 / 100;
    const n = tenure * 12;
    if (r === 0) return loanAmount / n;
    return Math.round((loanAmount * r * Math.pow(1 + r, n)) / (Math.pow(1 + r, n) - 1));
  };

  const emi = calculateEMI();
  const totalPayment = emi * tenure * 12;
  const totalInterest = totalPayment - loanAmount;
  const principalPercent = Math.round((loanAmount / totalPayment) * 100);

  const formatINR = (n: number) => {
    if (n >= 10000000) return `₹${(n / 10000000).toFixed(2)} Cr`;
    if (n >= 100000) return `₹${(n / 100000).toFixed(2)} L`;
    return `₹${n.toLocaleString('en-IN')}`;
  };

  const banks = [
    { name: 'SBI Home Loan', rate: '8.40%', type: 'Floating', processing: '0%' },
    { name: 'HDFC Bank', rate: '8.45%', type: 'Floating', processing: '0.50%' },
    { name: 'ICICI Bank', rate: '8.50%', type: 'Floating', processing: '0.50%' },
    { name: 'Axis Bank', rate: '8.55%', type: 'Floating', processing: '1%' },
    { name: 'PNB Housing', rate: '8.60%', type: 'Fixed/Floating', processing: '0.50%' },
    { name: 'LIC Housing', rate: '8.50%', type: 'Floating', processing: '0%' },
  ];

  return (
    <div className="min-h-screen section-dark pt-28">
      {/* Hero */}
      <div className="py-16" style={{ background: 'linear-gradient(135deg, #0D0D15, #111118)' }}>
        <div className="max-w-7xl mx-auto px-4 md:px-6 text-center">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <span className="text-yellow-500/70 text-xs uppercase tracking-[0.3em]">Financial Planning</span>
            <h1 className="text-4xl md:text-6xl font-bold text-white mt-3 mb-4" style={{ fontFamily: 'Playfair Display, serif' }}>
              EMI <span className="text-gold-gradient">Calculator</span>
            </h1>
            <div className="section-divider mx-auto" />
            <p className="text-white/50 mt-4 max-w-xl mx-auto">
              Plan your home loan with precision. Instant EMI calculations and expert loan assistance.
            </p>
          </motion.div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 md:px-6 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Calculator */}
          <div className="lg:col-span-2 space-y-6">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="glass-card p-8 rounded-2xl"
            >
              <h2 className="text-2xl font-bold text-white mb-8" style={{ fontFamily: 'Playfair Display, serif' }}>
                Configure Your Home Loan
              </h2>

              {/* Loan Amount */}
              <div className="mb-8">
                <div className="flex justify-between mb-3">
                  <label className="text-white/60 text-sm font-medium">Loan Amount</label>
                  <div className="flex items-center gap-2">
                    <span className="text-yellow-500 font-bold">{formatINR(loanAmount)}</span>
                  </div>
                </div>
                <input type="range" min="500000" max="50000000" step="100000"
                  value={loanAmount} onChange={e => setLoanAmount(Number(e.target.value))} className="w-full" />
                <div className="flex justify-between mt-2">
                  <span className="text-white/30 text-xs">₹5 Lakh</span>
                  <span className="text-white/30 text-xs">₹5 Crore</span>
                </div>
                <div className="grid grid-cols-4 gap-2 mt-3">
                  {[2000000, 5000000, 10000000, 20000000].map(v => (
                    <button key={v} onClick={() => setLoanAmount(v)}
                      className={`py-1.5 rounded-lg text-xs font-medium border transition-all ${
                        loanAmount === v ? 'border-yellow-500 bg-yellow-500/10 text-yellow-500' : 'border-white/10 text-white/40 hover:border-yellow-500/30'
                      }`}>
                      {formatINR(v)}
                    </button>
                  ))}
                </div>
              </div>

              {/* Interest Rate */}
              <div className="mb-8">
                <div className="flex justify-between mb-3">
                  <label className="text-white/60 text-sm font-medium">Annual Interest Rate</label>
                  <span className="text-yellow-500 font-bold">{interestRate}% p.a.</span>
                </div>
                <input type="range" min="6" max="18" step="0.05"
                  value={interestRate} onChange={e => setInterestRate(Number(e.target.value))} className="w-full" />
                <div className="flex justify-between mt-2">
                  <span className="text-white/30 text-xs">6%</span>
                  <span className="text-white/30 text-xs">18%</span>
                </div>
                <div className="grid grid-cols-5 gap-2 mt-3">
                  {[7.5, 8, 8.5, 9, 10].map(v => (
                    <button key={v} onClick={() => setInterestRate(v)}
                      className={`py-1.5 rounded-lg text-xs font-medium border transition-all ${
                        interestRate === v ? 'border-yellow-500 bg-yellow-500/10 text-yellow-500' : 'border-white/10 text-white/40 hover:border-yellow-500/30'
                      }`}>
                      {v}%
                    </button>
                  ))}
                </div>
              </div>

              {/* Tenure */}
              <div className="mb-8">
                <div className="flex justify-between mb-3">
                  <label className="text-white/60 text-sm font-medium">Loan Tenure</label>
                  <span className="text-yellow-500 font-bold">{tenure} Years ({tenure * 12} EMIs)</span>
                </div>
                <input type="range" min="1" max="30" step="1"
                  value={tenure} onChange={e => setTenure(Number(e.target.value))} className="w-full" />
                <div className="flex justify-between mt-2">
                  <span className="text-white/30 text-xs">1 Year</span>
                  <span className="text-white/30 text-xs">30 Years</span>
                </div>
                <div className="grid grid-cols-5 gap-2 mt-3">
                  {[5, 10, 15, 20, 25].map(v => (
                    <button key={v} onClick={() => setTenure(v)}
                      className={`py-1.5 rounded-lg text-xs font-medium border transition-all ${
                        tenure === v ? 'border-yellow-500 bg-yellow-500/10 text-yellow-500' : 'border-white/10 text-white/40 hover:border-yellow-500/30'
                      }`}>
                      {v}yr
                    </button>
                  ))}
                </div>
              </div>
            </motion.div>

            {/* Results */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="emi-result p-8 text-center"
            >
              <p className="text-white/40 text-sm mb-2 uppercase tracking-widest">Your Monthly EMI</p>
              <div className="text-5xl md:text-6xl font-bold text-gold-gradient mb-3" style={{ fontFamily: 'Playfair Display, serif' }}>
                ₹{emi.toLocaleString('en-IN')}
              </div>
              <p className="text-white/30 text-sm">per month for {tenure} years</p>
            </motion.div>

            {/* Breakdown */}
            <div className="grid grid-cols-3 gap-4">
              {[
                { label: 'Loan Amount', value: formatINR(loanAmount), color: 'text-blue-400', bg: 'bg-blue-400' },
                { label: 'Total Interest', value: formatINR(totalInterest), color: 'text-orange-400', bg: 'bg-orange-400' },
                { label: 'Total Amount', value: formatINR(totalPayment), color: 'text-green-400', bg: 'bg-green-400' },
              ].map(({ label, value, color }) => (
                <div key={label} className="glass-card p-5 rounded-xl text-center">
                  <div className={`text-xl font-bold ${color} mb-1`} style={{ fontFamily: 'Playfair Display, serif' }}>{value}</div>
                  <div className="text-white/40 text-xs">{label}</div>
                </div>
              ))}
            </div>

            {/* Chart */}
            <div className="glass-card p-6 rounded-2xl">
              <p className="text-white/50 text-sm mb-4 font-medium">Payment Breakdown</p>
              <div className="flex rounded-xl overflow-hidden h-8">
                <div className="bg-blue-400 flex items-center justify-center transition-all duration-700" style={{ width: `${principalPercent}%` }}>
                  <span className="text-white text-xs font-bold">{principalPercent}%</span>
                </div>
                <div className="bg-orange-400 flex items-center justify-center transition-all duration-700" style={{ width: `${100 - principalPercent}%` }}>
                  <span className="text-white text-xs font-bold">{100 - principalPercent}%</span>
                </div>
              </div>
              <div className="flex gap-6 mt-4">
                <div className="flex items-center gap-2"><div className="w-3 h-3 rounded-full bg-blue-400" /><span className="text-white/40 text-sm">Principal</span></div>
                <div className="flex items-center gap-2"><div className="w-3 h-3 rounded-full bg-orange-400" /><span className="text-white/40 text-sm">Interest</span></div>
              </div>
            </div>

            {/* Bank comparison */}
            <div className="glass-card p-6 rounded-2xl">
              <h3 className="text-white font-semibold mb-5" style={{ fontFamily: 'Playfair Display, serif' }}>Bank Rate Comparison</h3>
              <div className="space-y-3">
                {banks.map(bank => (
                  <div key={bank.name} className="flex items-center justify-between py-3 border-b border-white/5 last:border-0">
                    <div>
                      <div className="text-white/80 text-sm font-medium">{bank.name}</div>
                      <div className="text-white/30 text-xs">{bank.type} • Processing: {bank.processing}</div>
                    </div>
                    <div className="text-yellow-500 font-bold">{bank.rate}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right sidebar */}
          <div className="space-y-6">
            {/* Loan assistance */}
            <div className="glass-card p-6 rounded-2xl sticky top-28">
              <h3 className="text-white font-semibold mb-1" style={{ fontFamily: 'Playfair Display, serif' }}>Get Loan Assistance</h3>
              <p className="text-white/40 text-sm mb-5">Our experts will help you get the best home loan rates</p>
              <div className="space-y-4 mb-5">
                <input type="text" placeholder="Your Name" value={formData.name}
                  onChange={e => setFormData(p => ({ ...p, name: e.target.value }))}
                  className="input-luxury w-full px-4 py-3 text-sm" />
                <input type="tel" placeholder="Phone Number" value={formData.phone}
                  onChange={e => setFormData(p => ({ ...p, phone: e.target.value }))}
                  className="input-luxury w-full px-4 py-3 text-sm" />
              </div>
              <a
                href={`https://wa.me/919914542500?text=Hi%2C%20I%20am%20${encodeURIComponent(formData.name)}%20and%20I%20need%20home%20loan%20assistance.%20My%20loan%20amount%20is%20${encodeURIComponent(formatINR(loanAmount))}%20for%20${tenure}%20years.%20Phone:%20${encodeURIComponent(formData.phone)}`}
                target="_blank" rel="noopener noreferrer"
                className="btn-gold w-full py-4 rounded-xl text-sm font-bold text-center block mb-3"
              >
                Get Free Loan Advice
              </a>
              <a href="tel:+919914542500"
                className="flex items-center justify-center gap-2 w-full py-3 rounded-xl border border-yellow-500/30 text-yellow-500 text-sm font-medium hover:bg-yellow-500/10 transition-colors">
                <FaPhone /> Call +91 99145 42500
              </a>

              <div className="mt-5 pt-5 border-t border-white/5 space-y-3">
                {['No Prepayment Charges', 'Quick Loan Approval', 'Best Interest Rates', 'Minimal Documentation',
                  'Dedicated Loan Manager'].map(f => (
                  <div key={f} className="flex items-center gap-2 text-xs text-white/40">
                    <FaCheck className="w-3 h-3 text-yellow-500/60 flex-shrink-0" />
                    {f}
                  </div>
                ))}
              </div>
            </div>

            {/* Tips */}
            <div className="glass-card p-6 rounded-2xl">
              <h3 className="text-white font-semibold mb-4" style={{ fontFamily: 'Playfair Display, serif' }}>💡 Smart Tips</h3>
              <div className="space-y-4">
                {[
                  { tip: 'Higher down payment reduces interest burden significantly.' },
                  { tip: 'Pre-payment can save lakhs in interest over the loan tenure.' },
                  { tip: 'Compare floating vs fixed rates based on market conditions.' },
                  { tip: 'Maintain a CIBIL score of 750+ for best loan rates.' },
                ].map(({ tip }, i) => (
                  <div key={i} className="flex gap-3">
                    <div className="w-5 h-5 rounded-full bg-yellow-500/20 text-yellow-500 text-xs flex items-center justify-center flex-shrink-0 mt-0.5">{i + 1}</div>
                    <p className="text-white/50 text-sm">{tip}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
