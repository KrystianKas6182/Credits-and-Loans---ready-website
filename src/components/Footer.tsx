import { Building2 } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-slate-950 text-slate-400 py-12 border-t border-slate-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-4 gap-8 mb-8">
          <div className="col-span-2">
            <div className="flex items-center gap-2 mb-4">
              <Building2 className="w-6 h-6 text-amber-500" />
              <span className="text-xl font-serif font-bold text-white">Apex Capital</span>
            </div>
            <p className="text-sm max-w-sm">
              Providing non-dilutive investment capital and strategic credit lines to scaling enterprises worldwide.
            </p>
          </div>
          <div>
            <h4 className="text-white font-bold mb-4">Solutions</h4>
            <ul className="space-y-2 text-sm">
              <li><a href="#" className="hover:text-amber-500 transition-colors">Term Loans</a></li>
              <li><a href="#" className="hover:text-amber-500 transition-colors">Lines of Credit</a></li>
              <li><a href="#" className="hover:text-amber-500 transition-colors">Equipment Financing</a></li>
              <li><a href="#" className="hover:text-amber-500 transition-colors">Acquisition Capital</a></li>
            </ul>
          </div>
          <div>
            <h4 className="text-white font-bold mb-4">Company</h4>
            <ul className="space-y-2 text-sm">
              <li><a href="#" className="hover:text-amber-500 transition-colors">About Us</a></li>
              <li><a href="#" className="hover:text-amber-500 transition-colors">Careers</a></li>
              <li><a href="#" className="hover:text-amber-500 transition-colors">Contact</a></li>
              <li><a href="#" className="hover:text-amber-500 transition-colors">Privacy Policy</a></li>
            </ul>
          </div>
        </div>
        <div className="pt-8 border-t border-slate-800 text-sm flex flex-col md:flex-row justify-between items-center">
          <p>&copy; {new Date().getFullYear()} Apex Capital Partners LLC. All rights reserved.</p>
          <p className="mt-2 md:mt-0">Loans subject to credit approval.</p>
        </div>
      </div>
    </footer>
  );
}
