import React from 'react';
import { whyChooseXcelore } from '../data';
import LucideIcon from './LucideIcon';

export default function WhyChooseUs() {
  return (
    <section id="why-choose-us" className="py-20 bg-[#030712] border-b border-slate-900/60 text-white relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="max-w-3xl mx-auto text-center mb-16">
          <span className="text-xs font-bold text-cyan-400 uppercase tracking-widest bg-cyan-500/10 border border-cyan-500/20 px-3 py-1 rounded-full">
            Our Advantage
          </span>
          <h2 className="text-3xl sm:text-4xl font-black text-white tracking-tight mt-3 mb-4">
            Why choose Xcelore as your mobile app development company
          </h2>
          <p className="text-lg text-slate-300 leading-relaxed">
            We operate as an extension of your product team. We don’t just write code; we architect secure, compliant, and highly rated mobile experiences.
          </p>
        </div>

        {/* Bento Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 text-left">
          {whyChooseXcelore.map((item) => (
            <div
              key={item.title}
              className="bg-[#090d16]/40 border border-slate-900/60 rounded-2xl p-6 hover:bg-[#090d16]/80 hover:border-cyan-500/30 hover:shadow-[0_0_30px_rgba(6,182,212,0.1)] transition-all duration-300 group flex flex-col justify-between"
            >
              <div className="space-y-4">
                {/* Icon Block */}
                <div className="flex justify-between items-center">
                  <div className="w-10 h-10 rounded-xl bg-cyan-500/10 text-cyan-400 flex items-center justify-center font-bold">
                    <LucideIcon name={item.icon} size={18} />
                  </div>
                  
                  {/* Metric Pill */}
                  {item.stat && (
                    <span className="text-[10px] font-black text-cyan-400 bg-cyan-500/10 border border-cyan-500/20 px-2 py-0.5 rounded-md font-mono">
                      {item.stat}
                    </span>
                  )}
                </div>

                {/* Content */}
                <div className="space-y-1.5">
                  <h3 className="font-bold text-white text-base group-hover:text-cyan-400 transition-colors">
                    {item.title}
                  </h3>
                  <p className="text-xs text-slate-400 leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </div>

              {/* Bottom tag indicator */}
              {item.label && (
                <div className="mt-5 pt-3 border-t border-slate-900/60 flex items-center justify-between text-[10px] font-bold text-slate-500">
                  <span>METRIC STANDARD</span>
                  <span className="text-slate-400 font-mono">{item.label}</span>
                </div>
              )}
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
