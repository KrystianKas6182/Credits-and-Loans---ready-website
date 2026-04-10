import { motion } from 'motion/react';
import { Quote } from 'lucide-react';

const testimonials = [
  {
    quote: "Traditional banks wanted 6 months and a mountain of paperwork. Apex Capital funded our $12M acquisition in 5 days. They are the true definition of a growth partner.",
    author: "Sarah Jenkins",
    title: "CFO, TechFlow Solutions",
    image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=200&auto=format&fit=crop"
  },
  {
    quote: "The flexibility of their terms allowed us to scale our manufacturing output by 300% without sacrificing equity. The ROI on their capital was immediate.",
    author: "Marcus Chen",
    title: "CEO, Nexus Manufacturing",
    image: "https://images.unsplash.com/photo-1560250097-0b93528c311a?q=80&w=200&auto=format&fit=crop"
  },
  {
    quote: "Having a dedicated account manager who actually understands SaaS metrics made all the difference. They didn't just give us a loan; they gave us a strategy.",
    author: "David Reynolds",
    title: "Founder, CloudSync",
    image: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?q=80&w=200&auto=format&fit=crop"
  }
];

export default function Testimonials() {
  return (
    <section id="testimonials" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-serif font-bold text-slate-900 mb-4">Trusted by Visionary Leaders</h2>
          <p className="text-lg text-slate-600">See how we've helped companies across industries achieve their most ambitious growth targets.</p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((t, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="bg-slate-50 p-8 rounded-2xl border border-slate-100 relative"
            >
              <Quote className="absolute top-6 right-6 w-10 h-10 text-slate-200" />
              <p className="text-slate-700 italic mb-8 relative z-10">"{t.quote}"</p>
              <div className="flex items-center gap-4">
                <img src={t.image} alt={t.author} className="w-12 h-12 rounded-full object-cover" />
                <div>
                  <h4 className="font-bold text-slate-900">{t.author}</h4>
                  <p className="text-sm text-slate-500">{t.title}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
