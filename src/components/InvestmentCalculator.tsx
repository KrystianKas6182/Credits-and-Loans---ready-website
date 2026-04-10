import { useState, useEffect } from 'react';
import { motion } from 'motion/react';

export default function InvestmentCalculator() {
  const [amount, setAmount] = useState(5000000);
  const [term, setTerm] = useState(60);
  const [monthlyPayment, setMonthlyPayment] = useState(0);

  useEffect(() => {
    // Simple amortization formula
    // Assuming a base annual rate of 6.5%
    const annualRate = 0.065;
    const monthlyRate = annualRate / 12;
    const payment = (amount * monthlyRate * Math.pow(1 + monthlyRate, term)) / (Math.pow(1 + monthlyRate, term) - 1);
    setMonthlyPayment(payment);
  }, [amount, term]);

  const formatCurrency = (val: number) =>
    new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 }).format(val);

  return (
    <section id="calculator" className="py-24 bg-slate-900 text-white">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-3xl md:text-4xl font-serif font-bold mb-4">Interactive Loan Calculator</h2>
            <p className="text-slate-400 mb-8">Model your potential investment. Adjust the capital needed and repayment term to estimate your monthly commitment.</p>

            <div className="space-y-8">
              <div>
                <div className="flex justify-between mb-2">
                  <label className="font-medium text-slate-300">Capital Needed</label>
                  <span className="font-bold text-amber-500">{formatCurrency(amount)}</span>
                </div>
                <input
                  type="range"
                  min="100000"
                  max="50000000"
                  step="100000"
                  value={amount}
                  onChange={(e) => setAmount(Number(e.target.value))}
                  className="w-full h-2 bg-slate-700 rounded-lg appearance-none cursor-pointer accent-amber-500"
                />
                <div className="flex justify-between text-xs text-slate-500 mt-2">
                  <span>$100k</span>
                  <span>$50M</span>
                </div>
              </div>

              <div>
                <div className="flex justify-between mb-2">
                  <label className="font-medium text-slate-300">Repayment Term</label>
                  <span className="font-bold text-amber-500">{term} Months</span>
                </div>
                <input
                  type="range"
                  min="12"
                  max="120"
                  step="12"
                  value={term}
                  onChange={(e) => setTerm(Number(e.target.value))}
                  className="w-full h-2 bg-slate-700 rounded-lg appearance-none cursor-pointer accent-amber-500"
                />
                <div className="flex justify-between text-xs text-slate-500 mt-2">
                  <span>12 mos</span>
                  <span>120 mos</span>
                </div>
              </div>
            </div>
          </div>

          <motion.div
            className="bg-slate-800 p-8 rounded-2xl border border-slate-700 text-center"
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
          >
            <p className="text-slate-400 font-medium mb-2">Estimated Monthly Payment</p>
            <div className="text-5xl font-serif font-bold text-white mb-4">
              {formatCurrency(monthlyPayment)}
            </div>
            <p className="text-sm text-slate-500 mb-8">Based on a 6.5% estimated annual percentage rate. Final rates may vary.</p>
            <a href="#apply" className="block w-full py-4 bg-amber-500 hover:bg-amber-400 text-slate-900 rounded-md font-bold text-lg transition-colors">
              Apply for this Amount
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
