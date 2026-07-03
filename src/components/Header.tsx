import React, { useState, useEffect } from 'react';
import LucideIcon from './LucideIcon';

export default function Header() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
      scrolled 
        ? 'bg-[#030712]/80 backdrop-blur-md border-b border-slate-800/60 py-3 shadow-lg shadow-cyan-950/10' 
        : 'bg-transparent py-5'
    }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex justify-between items-center">
        
        {/* Brand logo */}
        <button 
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className="flex items-center gap-2 cursor-pointer focus:outline-none group"
        >
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-cyan-400 to-blue-500 flex items-center justify-center text-slate-950 font-black text-sm shadow-[0_0_10px_rgba(34,211,238,0.2)] group-hover:shadow-[0_0_15px_rgba(34,211,238,0.4)] transition-all">
            X
          </div>
          <span className="font-extrabold text-white text-lg tracking-wider group-hover:text-cyan-400 transition-colors">
            Xcelore
          </span>
        </button>

        {/* Desktop nav links */}
        <nav className="hidden md:flex items-center gap-6 text-xs font-bold text-slate-300 tracking-wider uppercase">
          <button onClick={() => scrollToSection('services-section')} className="hover:text-cyan-400 cursor-pointer transition-colors">Services</button>
          <button onClick={() => scrollToSection('process-section')} className="hover:text-cyan-400 cursor-pointer transition-colors">Process</button>
          <button onClick={() => scrollToSection('technologies-section')} className="hover:text-cyan-400 cursor-pointer transition-colors">Technologies</button>
          <button onClick={() => scrollToSection('industries-section')} className="hover:text-cyan-400 cursor-pointer transition-colors">Industries</button>
          <button onClick={() => scrollToSection('cost-estimator')} className="hover:text-cyan-400 cursor-pointer transition-colors">Calculator</button>
          <button onClick={() => scrollToSection('faq-section')} className="hover:text-cyan-400 cursor-pointer transition-colors">FAQs</button>
        </nav>

        {/* Top CTA */}
        <div>
          <button
            onClick={() => scrollToSection('contact-cta')}
            className="px-4 py-2 text-xs font-bold bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-slate-950 rounded-lg shadow-[0_0_15px_rgba(6,182,212,0.25)] hover:shadow-[0_0_25px_rgba(6,182,212,0.45)] transition-all cursor-pointer"
          >
            Request Proposal
          </button>
        </div>

      </div>
    </header>
  );
}
