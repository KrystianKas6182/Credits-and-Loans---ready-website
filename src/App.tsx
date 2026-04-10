/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import TrustIndicators from './components/TrustIndicators';
import ValueProps from './components/ValueProps';
import InvestmentCalculator from './components/InvestmentCalculator';
import Testimonials from './components/Testimonials';
import LeadCaptureForm from './components/LeadCaptureForm';
import Footer from './components/Footer';

export default function App() {
  return (
    <div className="min-h-screen bg-slate-50 font-sans selection:bg-amber-500/30">
      <Navbar />
      <main>
        <HeroSection />
        <TrustIndicators />
        <ValueProps />
        <InvestmentCalculator />
        <Testimonials />
        <LeadCaptureForm />
      </main>
      <Footer />
    </div>
  );
}
