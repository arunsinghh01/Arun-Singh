import React, { useState } from 'react';
import { motion } from 'motion/react';
import { servicesData } from '../data';
import LucideIcon from './LucideIcon';

export default function Services() {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  // Helper to resolve Tailwind classes for color configurations
  const getColorClasses = (color: string) => {
    switch (color) {
      case 'indigo':
        return {
          bg: 'bg-[#090d16]/70 backdrop-blur-md',
          border: 'border-slate-800/80 hover:border-cyan-500/30',
          iconBg: 'bg-gradient-to-br from-cyan-400 to-cyan-600 text-slate-950 font-bold',
          textColor: 'text-cyan-400',
          glow: 'group-hover:bg-cyan-500/5'
        };
      case 'sky':
        return {
          bg: 'bg-[#090d16]/70 backdrop-blur-md',
          border: 'border-slate-800/80 hover:border-blue-500/30',
          iconBg: 'bg-gradient-to-br from-blue-400 to-blue-600 text-slate-950 font-bold',
          textColor: 'text-blue-400',
          glow: 'group-hover:bg-blue-500/5'
        };
      case 'emerald':
        return {
          bg: 'bg-[#090d16]/70 backdrop-blur-md',
          border: 'border-slate-800/80 hover:border-emerald-500/30',
          iconBg: 'bg-gradient-to-br from-emerald-400 to-emerald-600 text-slate-950 font-bold',
          textColor: 'text-emerald-400',
          glow: 'group-hover:bg-emerald-500/5'
        };
      case 'amber':
        return {
          bg: 'bg-[#090d16]/70 backdrop-blur-md',
          border: 'border-slate-800/80 hover:border-amber-500/30',
          iconBg: 'bg-gradient-to-br from-amber-400 to-amber-600 text-slate-950 font-bold',
          textColor: 'text-amber-400',
          glow: 'group-hover:bg-amber-500/5'
        };
      case 'blue':
        return {
          bg: 'bg-[#090d16]/70 backdrop-blur-md',
          border: 'border-slate-800/80 hover:border-blue-400/30',
          iconBg: 'bg-gradient-to-br from-blue-400 to-indigo-600 text-slate-950 font-bold',
          textColor: 'text-blue-400',
          glow: 'group-hover:bg-blue-400/5'
        };
      case 'rose':
        return {
          bg: 'bg-[#090d16]/70 backdrop-blur-md',
          border: 'border-slate-800/80 hover:border-indigo-500/30',
          iconBg: 'bg-gradient-to-br from-indigo-400 to-purple-600 text-slate-950 font-bold',
          textColor: 'text-indigo-400',
          glow: 'group-hover:bg-indigo-500/5'
        };
      default:
        return {
          bg: 'bg-[#090d16]/70 backdrop-blur-md',
          border: 'border-slate-800 hover:border-cyan-500/30',
          iconBg: 'bg-gradient-to-br from-cyan-400 to-blue-500 text-slate-950 font-bold',
          textColor: 'text-cyan-400',
          glow: 'group-hover:bg-cyan-500/5'
        };
    }
  };

  const scrollToEstimator = () => {
    const el = document.getElementById('cost-estimator');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="services-section" className="py-20 bg-[#030712] border-b border-slate-900/60 relative overflow-hidden">
      {/* Blur backgrounds */}
      <div className="absolute top-1/3 right-1/4 w-[600px] h-[600px] bg-blue-500/5 rounded-full blur-3xl pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="max-w-3xl mx-auto text-center mb-16">
          <span className="text-xs font-bold text-cyan-400 uppercase tracking-widest bg-cyan-500/10 border border-cyan-500/20 px-3 py-1 rounded-full">
            Our Offerings
          </span>
          <h2 className="text-3xl sm:text-4xl font-black text-white tracking-tight mt-3 mb-4">
            Professional Mobile App Development Services
          </h2>
          <p className="text-lg text-slate-400 leading-relaxed">
            We provide full-lifecycle software development, creating applications that scale effortlessly, safeguard transactional integrity, and deliver flawless user interactions.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {servicesData.map((service, index) => {
            const style = getColorClasses(service.color);
            return (
              <div
                key={service.id}
                onMouseEnter={() => setHoveredIndex(index)}
                onMouseLeave={() => setHoveredIndex(null)}
                className={`group relative rounded-2xl border p-8 transition-all duration-300 flex flex-col justify-between ${style.bg} ${style.border} shadow-[0_0_15px_rgba(0,0,0,0.1)] hover:shadow-[0_0_30px_rgba(6,182,212,0.06)]`}
              >
                {/* Ambient glow block on card hover */}
                <div className={`absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-0 pointer-events-none ${style.glow}`}></div>

                <div className="relative z-10 space-y-6">
                  {/* Icon Block */}
                  <div className={`w-12 h-12 rounded-xl flex items-center justify-center shadow-lg transition-transform duration-300 group-hover:scale-110 ${style.iconBg}`}>
                    <LucideIcon name={service.icon} size={22} />
                  </div>

                  {/* Text details */}
                  <div className="space-y-3 text-left">
                    <h3 className="text-xl font-bold text-white tracking-tight group-hover:text-cyan-300 transition-colors">
                      {service.title}
                    </h3>
                    <p className="text-sm text-slate-400 leading-relaxed">
                      {service.description}
                    </p>
                  </div>

                  {/* Bullet points list */}
                  <ul className="space-y-2.5 pt-4 border-t border-slate-800/80">
                    {service.features.map((feature, fIdx) => (
                      <li key={fIdx} className="flex items-start gap-2 text-xs text-slate-300">
                        <span className={`mt-0.5 shrink-0 ${style.textColor}`}>
                          <LucideIcon name="ShieldCheck" size={14} />
                        </span>
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Bottom Card Action */}
                <div className="relative z-10 pt-8 mt-6">
                  <button
                    onClick={scrollToEstimator}
                    className="w-full py-2.5 px-4 text-xs font-bold rounded-lg bg-slate-900 border border-slate-800 hover:border-cyan-500/30 text-white hover:text-cyan-400 transition-all flex items-center justify-center gap-1.5 cursor-pointer"
                  >
                    <span>Request Custom Build</span>
                    <LucideIcon name="ArrowRight" size={14} />
                  </button>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
