import { Building2 } from 'lucide-react';

export default function Navbar() {
  return (
    <nav className="fixed top-0 w-full z-50 bg-slate-900/90 backdrop-blur-md border-b border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Building2 className="w-8 h-8 text-amber-500" />
          <span className="text-2xl font-serif font-bold text-white">Apex Capital</span>
        </div>
        <div className="hidden md:flex items-center gap-8 text-sm font-medium text-slate-300">
          <a href="#products" className="hover:text-amber-500 transition-colors">Loan Products</a>
          <a href="#calculator" className="hover:text-amber-500 transition-colors">Calculator</a>
          <a href="#testimonials" className="hover:text-amber-500 transition-colors">Success Stories</a>
        </div>
        <a href="#apply" className="bg-amber-500 hover:bg-amber-400 text-slate-900 px-6 py-2.5 rounded-md font-semibold transition-colors">
          Apply Now
        </a>
      </div>
    </nav>
  );
}
