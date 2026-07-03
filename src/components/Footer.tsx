import React from 'react';
import LucideIcon from './LucideIcon';

export default function Footer() {
  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer className="bg-[#030712] border-t border-slate-900/60 text-slate-400 py-16 text-left relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid md:grid-cols-12 gap-8 pb-12 border-b border-slate-900">
          
          {/* Brand Col */}
          <div className="md:col-span-5 space-y-4">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-cyan-400 to-blue-500 flex items-center justify-center text-slate-950 font-black text-sm">
                X
              </div>
              <span className="font-extrabold text-white text-lg tracking-wider">Xcelore</span>
            </div>
            <p className="text-xs text-slate-400 leading-relaxed max-w-sm">
              Xcelore is a premium custom mobile engineering agency. We architect, code, and deploy resilient application experiences aligned with enterprise-grade security structures and cloud native elasticity.
            </p>
            {/* Trust Seals */}
            <div className="flex gap-4 pt-2">
              <div className="flex items-center gap-1 bg-[#090d16]/70 border border-slate-800 px-2 py-1 rounded text-[8px] font-mono text-cyan-400">
                <LucideIcon name="Shield" size={10} />
                <span>SOC2 TYPE II Certified</span>
              </div>
              <div className="flex items-center gap-1 bg-[#090d16]/70 border border-slate-800 px-2 py-1 rounded text-[8px] font-mono text-cyan-400">
                <LucideIcon name="Lock" size={10} />
                <span>ISO 27001 Compliant</span>
              </div>
              <div className="flex items-center gap-1 bg-[#090d16]/70 border border-slate-800 px-2 py-1 rounded text-[8px] font-mono text-cyan-400">
                <LucideIcon name="ShieldCheck" size={10} />
                <span>GDPR Regulated</span>
              </div>
            </div>
          </div>

          {/* Quick links */}
          <div className="md:col-span-3 space-y-3">
            <h4 className="text-xs font-bold text-white uppercase tracking-wider">Services Directory</h4>
            <div className="flex flex-col gap-2 text-xs">
              <button onClick={() => scrollToSection('services-section')} className="text-left hover:text-white transition-colors cursor-pointer">Custom App Development</button>
              <button onClick={() => scrollToSection('services-section')} className="text-left hover:text-white transition-colors cursor-pointer">iOS Native Engineering</button>
              <button onClick={() => scrollToSection('services-section')} className="text-left hover:text-white transition-colors cursor-pointer">Android Native Engineering</button>
              <button onClick={() => scrollToSection('services-section')} className="text-left hover:text-white transition-colors cursor-pointer">Cross-Platform Frameworks</button>
            </div>
          </div>

          {/* Resources */}
          <div className="md:col-span-2 space-y-3">
            <h4 className="text-xs font-bold text-white uppercase tracking-wider">Methodology</h4>
            <div className="flex flex-col gap-2 text-xs">
              <button onClick={() => scrollToSection('process-section')} className="text-left hover:text-white transition-colors cursor-pointer">7-Step Blueprints</button>
              <button onClick={() => scrollToSection('technologies-section')} className="text-left hover:text-white transition-colors cursor-pointer">Approved Tech Stack</button>
              <button onClick={() => scrollToSection('industries-section')} className="text-left hover:text-white transition-colors cursor-pointer font-bold">Industries We Serve</button>
            </div>
          </div>

          {/* Estimator Quick Actions */}
          <div className="md:col-span-2 space-y-3">
            <h4 className="text-xs font-bold text-white uppercase tracking-wider">Scoping Actions</h4>
            <div className="flex flex-col gap-2 text-xs">
              <button onClick={() => scrollToSection('cost-estimator')} className="text-left text-cyan-400 hover:text-cyan-300 font-bold transition-colors cursor-pointer">Dynamic Cost Calculator</button>
              <button onClick={() => scrollToSection('faq-section')} className="text-left hover:text-white transition-colors cursor-pointer">Frequently Inquired</button>
              <button onClick={() => scrollToSection('contact-cta')} className="text-left hover:text-white transition-colors cursor-pointer">Draft Secure NDA</button>
            </div>
          </div>

        </div>

        {/* Bottom copyright block */}
        <div className="pt-8 flex flex-col sm:flex-row justify-between items-center gap-4 text-xs text-slate-500">
          <span>&copy; {new Date().getFullYear()} Xcelore Software Engineering. All rights reserved.</span>
          <div className="flex gap-4">
            <span className="hover:text-slate-400 transition-colors">Privacy Charter</span>
            <span>&bull;</span>
            <span className="hover:text-slate-400 transition-colors">Client NDA Terms</span>
            <span>&bull;</span>
            <span className="hover:text-slate-400 transition-colors">SLA Guidelines</span>
          </div>
        </div>

      </div>
    </footer>
  );
}
