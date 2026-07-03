import React, { useState } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import Introduction from './components/Introduction';
import Services from './components/Services';
import Process from './components/Process';
import Technologies from './components/Technologies';
import Industries from './components/Industries';
import Estimator from './components/Estimator';
import WhyChooseUs from './components/WhyChooseUs';
import FAQ from './components/FAQ';
import ContactCTA from './components/ContactCTA';
import Footer from './components/Footer';

interface EstimateSummary {
  platforms: string[];
  features: string[];
  tier: string;
  estimatedCost: number;
  estimatedTime: number;
}

export default function App() {
  const [estimateSummary, setEstimateSummary] = useState<EstimateSummary | null>(null);

  const handleEstimateChange = (summary: EstimateSummary) => {
    setEstimateSummary(summary);
  };

  return (
    <div className="min-h-screen bg-[#030712] text-slate-100 selection:bg-cyan-400 selection:text-slate-950">
      {/* Top sticky navigation bar */}
      <Header />

      {/* Hero Block - contains H1, CTA and app simulator */}
      <Hero />

      {/* Introduction Block - H2 "Why your business needs a custom mobile application" + metrics comparison */}
      <Introduction />

      {/* Services Block - H2 "Our mobile app development services" + expandable offering cards */}
      <Services />

      {/* Process Block - H2 "Our mobile app development process" + dynamic 7-step timeline console */}
      <Process />

      {/* Technologies Block - H2 "Technologies we use" + interactive tab grid */}
      <Technologies />

      {/* Industries Block - H2 "Industries we serve" + interactive use case viewer */}
      <Industries />

      {/* Cost & Timeline Estimator - H2 "Why choose us" is right after, but features are mapped here */}
      <Estimator onEstimateChange={handleEstimateChange} />

      {/* Why Choose Us Block - H2 "Why choose Xcelore as your mobile app development company" + bento metrics */}
      <WhyChooseUs />

      {/* FAQs Block - custom expandable accordion inquiry system */}
      <FAQ />

      {/* Contact CTA Form with dynamic Estimate synchronization */}
      <ContactCTA estimateSummary={estimateSummary} />

      {/* Brand Footer with quick coordinates & security seals */}
      <Footer />
    </div>
  );
}
