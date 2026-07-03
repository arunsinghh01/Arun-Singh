import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { industriesData } from '../data';
import LucideIcon from './LucideIcon';

export default function Industries() {
  const [activeIndex, setActiveIndex] = useState<number>(0);

  const getIndustryIcon = (name: string) => {
    if (name.includes('ISV')) return 'HardDrive';
    if (name.includes('BFSI')) return 'Shield';
    if (name.includes('Manufacturing')) return 'Factory';
    if (name.includes('Fintech')) return 'DollarSign';
    if (name.includes('Logistic')) return 'Truck';
    if (name.includes('Retail')) return 'ShoppingBag';
    if (name.includes('Travel')) return 'Compass';
    return 'Cloud';
  };

  const activeIndustry = industriesData[activeIndex];

  return (
    <section id="industries-section" className="py-20 bg-[#030712] border-b border-slate-900/60 relative overflow-hidden">
      {/* Decorative glows */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] bg-cyan-500/5 rounded-full blur-3xl pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="max-w-3xl mx-auto text-center mb-16">
          <span className="text-xs font-bold text-cyan-400 uppercase tracking-widest bg-cyan-500/10 border border-cyan-500/20 px-3 py-1 rounded-full">
            Expertise Ecosystem
          </span>
          <h2 className="text-3xl sm:text-4xl font-black text-white tracking-tight mt-3 mb-4">
            Industries We Serve
          </h2>
          <p className="text-lg text-slate-400 leading-relaxed">
            Every vertical has unique compliance mandates and user behaviors. We design customized workflows tailored to your sector’s strict requirements.
          </p>
        </div>

        <div className="grid lg:grid-cols-12 gap-8 items-start">
          
          {/* Industry Sidebar Selector (Left Column) */}
          <div className="lg:col-span-5 space-y-2.5">
            <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-3 text-left pl-1">
              Select Your Industry
            </h3>
            
            <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-1 gap-2">
              {industriesData.map((ind, index) => {
                const isActive = index === activeIndex;
                return (
                  <button
                    key={ind.name}
                    onClick={() => setActiveIndex(index)}
                    className={`text-left p-3.5 rounded-xl transition-all border flex items-center gap-3 cursor-pointer ${
                      isActive 
                        ? 'bg-gradient-to-r from-cyan-500 to-blue-500 text-slate-950 border-transparent shadow-lg shadow-cyan-500/15 font-extrabold' 
                        : 'bg-[#090d16]/70 hover:bg-[#0c121f] text-slate-300 border-slate-800/80 hover:border-slate-700'
                    }`}
                  >
                    <div className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 ${
                      isActive ? 'bg-slate-950/40 text-slate-950' : 'bg-slate-950/80 text-cyan-400'
                    }`}>
                      <LucideIcon name={getIndustryIcon(ind.name)} size={16} />
                    </div>
                    <span className="font-bold text-xs sm:text-sm tracking-tight truncate">
                      {ind.name.split(' (')[0]}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Industry Showcase Dashboard (Right Column) */}
          <div className="lg:col-span-7">
            <div className="bg-[#090d16]/70 backdrop-blur-md border border-slate-800/80 rounded-2xl p-6 sm:p-8 text-white text-left relative overflow-hidden shadow-xl min-h-[460px] flex flex-col justify-between">
              {/* Decorative graphic nodes */}
              <div className="absolute top-0 right-0 w-48 h-48 bg-cyan-500/10 rounded-full blur-3xl pointer-events-none"></div>
              <div className="absolute bottom-0 left-0 w-32 h-32 bg-blue-500/5 rounded-full blur-2xl pointer-events-none"></div>

              <AnimatePresence mode="wait">
                <motion.div
                  key={activeIndex}
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -15 }}
                  transition={{ duration: 0.25 }}
                  className="space-y-6 flex-1"
                >
                  {/* Industry Label & Title */}
                  <div className="flex items-center justify-between border-b border-slate-850 pb-4">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-cyan-400 to-blue-500 text-slate-950 flex items-center justify-center font-bold">
                        <LucideIcon name={getIndustryIcon(activeIndustry.name)} size={20} />
                      </div>
                      <div>
                        <h4 className="text-lg sm:text-xl font-bold tracking-tight text-white">
                          {activeIndustry.name}
                        </h4>
                        <span className="text-[10px] text-cyan-400 font-bold uppercase tracking-widest">
                          Sector-Specific Solutions
                        </span>
                      </div>
                    </div>
                    <span className="text-[10px] font-mono text-cyan-400 bg-cyan-500/10 border border-cyan-500/20 px-2 py-0.5 rounded uppercase font-semibold">
                      Live Standard
                    </span>
                  </div>

                  {/* Description */}
                  <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
                    {activeIndustry.description}
                  </p>

                  {/* Essential Mobile Features */}
                  <div className="space-y-3">
                    <span className="text-[10px] font-bold text-cyan-400 uppercase tracking-widest block">
                      Required App Features & Security Standards:
                    </span>
                    <div className="grid sm:grid-cols-2 gap-2">
                      {activeIndustry.features.map((feat, idx) => (
                        <div key={idx} className="flex items-center gap-2 bg-slate-950 border border-slate-850 rounded-lg p-2.5">
                          <span className="text-cyan-400 shrink-0">
                            <LucideIcon name="ShieldCheck" size={14} />
                          </span>
                          <span className="text-xs text-slate-200 font-medium">{feat}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Real-World Case Summary */}
                  <div className="bg-slate-950/50 border border-cyan-500/10 rounded-xl p-4 sm:p-5 relative overflow-hidden">
                    <div className="absolute top-0 right-0 p-1 opacity-5">
                      <LucideIcon name="Award" size={72} />
                    </div>
                    <span className="text-[9px] font-bold text-slate-500 uppercase tracking-widest block mb-1">
                      Xcelore Sector Track Record:
                    </span>
                    <p className="text-xs text-slate-300 italic leading-relaxed">
                      "{activeIndustry.caseStudy}"
                    </p>
                  </div>

                </motion.div>
              </AnimatePresence>

              {/* conversion anchor */}
              <div className="mt-8 border-t border-slate-800/80 pt-4 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 text-xs">
                <span className="text-slate-400">
                  Ready to deploy high-concurrency architecture in your industry?
                </span>
                <button
                  onClick={() => {
                    const el = document.getElementById('cost-estimator');
                    if (el) el.scrollIntoView({ behavior: 'smooth' });
                  }}
                  className="text-cyan-400 hover:text-cyan-300 font-bold flex items-center gap-1 cursor-pointer transition-colors"
                >
                  <span>Build For {activeIndustry.name.split(' (')[0]}</span>
                  <LucideIcon name="ArrowRight" size={12} />
                </button>
              </div>

            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
