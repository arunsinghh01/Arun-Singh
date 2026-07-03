import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { technologyStack } from '../data';
import LucideIcon from './LucideIcon';

type TechCategory = 'Frontend' | 'Backend' | 'Database' | 'Cloud';

export default function Technologies() {
  const [activeTab, setActiveTab] = useState<TechCategory>('Frontend');

  const filteredTech = technologyStack.filter(tech => tech.category === activeTab);

  return (
    <section id="technologies-section" className="py-20 bg-[#030712] border-b border-slate-900/60 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="max-w-3xl mx-auto text-center mb-16">
          <span className="text-xs font-bold text-cyan-400 uppercase tracking-widest bg-cyan-500/10 border border-cyan-500/20 px-3 py-1 rounded-full">
            Our Tech Stack
          </span>
          <h2 className="text-3xl sm:text-4xl font-black text-white tracking-tight mt-3 mb-4">
            Modern Technologies We Use
          </h2>
          <p className="text-lg text-slate-400 leading-relaxed">
            We avoid outdated frameworks. We build using cutting-edge, industry-standard languages and tools that guarantee native performance, secure encryption, and smooth scaling.
          </p>
        </div>

        {/* Tab Selection Console */}
        <div className="flex justify-center mb-10">
          <div className="flex p-1 bg-slate-950/80 border border-slate-800/80 rounded-xl shadow-md max-w-xl w-full">
            {(['Frontend', 'Backend', 'Database', 'Cloud'] as TechCategory[]).map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveTab(cat)}
                className={`flex-1 py-3 text-xs sm:text-sm font-bold rounded-lg transition-all cursor-pointer ${
                  activeTab === cat 
                    ? 'bg-gradient-to-r from-cyan-500 to-blue-500 text-slate-950 shadow-md shadow-cyan-500/15' 
                    : 'text-slate-400 hover:text-white hover:bg-slate-900/40'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Tech Stack Cards Grid */}
        <div className="min-h-[280px]">
          <motion.div 
            layout
            className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 text-left"
          >
            <AnimatePresence mode="popLayout">
              {filteredTech.map((tech) => (
                <motion.div
                  key={tech.name}
                  layout
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.25 }}
                  className="bg-[#090d16]/70 backdrop-blur-md border border-slate-800/80 rounded-2xl p-6 shadow-xs hover:shadow-lg hover:border-cyan-500/30 hover:-translate-y-1 transition-all group relative overflow-hidden"
                >
                  {/* Subtle hover background highlight */}
                  <div className="absolute top-0 right-0 w-24 h-24 bg-cyan-500/5 rounded-full blur-xl opacity-0 group-hover:opacity-100 transition-opacity"></div>

                  <div className="space-y-4 relative z-10">
                    {/* Header: Icon + Category tag */}
                    <div className="flex justify-between items-start">
                      <div className="w-10 h-10 rounded-xl bg-cyan-500/10 text-cyan-400 flex items-center justify-center font-bold">
                        <LucideIcon name={tech.icon} size={20} />
                      </div>
                      <span className="text-[9px] font-bold text-cyan-400 bg-cyan-500/10 border border-cyan-500/20 px-2 py-0.5 rounded-full uppercase tracking-wider">
                        {tech.tag}
                      </span>
                    </div>

                    {/* Tech details */}
                    <div>
                      <h3 className="font-bold text-white text-base group-hover:text-cyan-300 transition-colors">
                        {tech.name}
                      </h3>
                      <p className="text-xs text-slate-400 leading-relaxed mt-1.5 min-h-[48px]">
                        {tech.description}
                      </p>
                    </div>

                    {/* Quality badge indicator */}
                    <div className="pt-3 border-t border-slate-800/60 flex items-center gap-1.5 text-[10px] font-mono text-slate-400">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-500"></span>
                      <span>Xcelore Approved</span>
                    </div>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        </div>

        {/* Informative Footer */}
        <div className="mt-12 bg-slate-900/30 backdrop-blur-md text-white rounded-2xl p-6 sm:p-8 text-left border border-slate-800/80 relative overflow-hidden shadow-xl">
          <div className="absolute top-0 right-0 w-64 h-64 bg-cyan-500/10 rounded-full blur-3xl"></div>
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 relative z-10">
            <div className="space-y-1.5 max-w-2xl">
              <h3 className="font-bold text-lg text-white tracking-tight">
                Need compatibility with another custom internal system?
              </h3>
              <p className="text-xs sm:text-sm text-slate-300">
                Our architects specialize in legacy synchronization and custom RPC integrations. Tell us about your proprietary technologies, and we will build tailored connectors.
              </p>
            </div>
            <button
              onClick={() => {
                const el = document.getElementById('contact-cta');
                if (el) el.scrollIntoView({ behavior: 'smooth' });
              }}
              className="px-5 py-2.5 bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-slate-950 font-bold rounded-lg shadow-[0_0_15px_rgba(6,182,212,0.25)] hover:shadow-[0_0_25px_rgba(6,182,212,0.45)] transition-all whitespace-nowrap cursor-pointer"
            >
              Consult an Architect
            </button>
          </div>
        </div>

      </div>
    </section>
  );
}
