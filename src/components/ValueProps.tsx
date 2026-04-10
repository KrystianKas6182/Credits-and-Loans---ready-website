import { motion } from 'motion/react';
import { Zap, SlidersHorizontal, Users } from 'lucide-react';

const props = [
  {
    icon: SlidersHorizontal,
    title: "Flexible Terms",
    description: "Custom-tailored repayment schedules from 12 to 120 months designed to match your cash flow cycles."
  },
  {
    icon: Zap,
    title: "Rapid Deployment",
    description: "Bypass the months-long traditional bank process. Get approved and funded in as little as 48 hours."
  },
  {
    icon: Users,
    title: "Dedicated Account Managers",
    description: "Direct access to a senior financial strategist who understands your industry and growth objectives."
  }
];

export default function ValueProps() {
  return (
    <section id="products" className="py-24 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl md:text-4xl font-serif font-bold text-slate-900 mb-4">The Agile Solution for Scaling Companies</h2>
          <p className="text-lg text-slate-600">Stop letting rigid traditional banking slow your momentum. Our investment loans are engineered for speed, flexibility, and scale.</p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {props.map((prop, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-white p-8 rounded-xl shadow-sm border border-slate-100 hover:shadow-md transition-shadow"
            >
              <div className="w-14 h-14 bg-amber-100 rounded-lg flex items-center justify-center mb-6">
                <prop.icon className="w-7 h-7 text-amber-600" />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-3">{prop.title}</h3>
              <p className="text-slate-600 leading-relaxed">{prop.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
