import { motion } from 'motion/react';

const companies = [
  "Acme Corp", "Global Tech", "Stark Industries", "Wayne Enterprises", "Cyberdyne", "Massive Dynamic"
];

export default function TrustIndicators() {
  return (
    <section className="py-10 bg-slate-900 border-y border-slate-800 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-6 text-center">
        <p className="text-sm font-medium text-slate-400 uppercase tracking-widest">Trusted by Fortune 500 CFOs & Industry Leaders</p>
      </div>
      <div className="relative flex overflow-x-hidden">
        <motion.div
          className="flex whitespace-nowrap gap-16 px-8 items-center"
          animate={{ x: ["0%", "-50%"] }}
          transition={{ repeat: Infinity, ease: "linear", duration: 20 }}
        >
          {[...companies, ...companies, ...companies].map((company, i) => (
            <span key={i} className="text-2xl font-serif font-bold text-slate-700">
              {company}
            </span>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
