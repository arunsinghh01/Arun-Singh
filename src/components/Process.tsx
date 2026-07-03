import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { processSteps } from '../data';
import LucideIcon from './LucideIcon';

export default function Process() {
  const [activeStep, setActiveStep] = useState<number>(1);

  const getStepIcon = (stepNum: number) => {
    switch (stepNum) {
      case 1: return 'Compass';
      case 2: return 'Layers';
      case 3: return 'Sparkles';
      case 4: return 'Code';
      case 5: return 'ShieldCheck';
      case 6: return 'Box';
      case 7: return 'TrendingUp';
      default: return 'Cpu';
    }
  };

  const activeData = processSteps.find(s => s.step === activeStep) || processSteps[0];

  return (
    <section id="process-section" className="py-20 bg-[#030712] border-b border-slate-900/60 text-white overflow-hidden relative">
      {/* Visual background details */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-cyan-500/5 rounded-full blur-3xl pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="max-w-3xl mx-auto text-center mb-16">
          <span className="text-xs font-bold text-cyan-400 uppercase tracking-widest bg-cyan-500/10 border border-cyan-500/20 px-3 py-1 rounded-full">
            Our Blueprint
          </span>
          <h2 className="text-3xl sm:text-4xl font-black text-white tracking-tight mt-3 mb-4">
            Our Mobile App Development Process
          </h2>
          <p className="text-lg text-slate-300 leading-relaxed">
            We employ a rigorous, transparent agile delivery workflow that minimizes risk and guarantees high-performance app outputs on-time.
          </p>
        </div>

        {/* Timeline Progress Tracker Header */}
        <div className="mb-12 overflow-x-auto pb-4 scrollbar-thin scrollbar-thumb-slate-800 scrollbar-track-transparent">
          <div className="flex justify-between items-center min-w-[768px] relative px-4">
            {/* Connecting line */}
            <div className="absolute top-1/2 left-0 right-0 h-1 bg-slate-800 -translate-y-1/2 z-0"></div>
            
            {/* Colored highlight line up to active step */}
            <div 
              className="absolute top-1/2 left-0 h-1 bg-gradient-to-r from-cyan-400 to-blue-500 -translate-y-1/2 z-0 transition-all duration-500"
              style={{ width: `${((activeStep - 1) / 6) * 100}%` }}
            ></div>

            {processSteps.map((stepItem) => {
              const isCompleted = stepItem.step < activeStep;
              const isActive = stepItem.step === activeStep;
              
              return (
                <button
                  key={stepItem.step}
                  onClick={() => setActiveStep(stepItem.step)}
                  className="relative z-10 flex flex-col items-center group cursor-pointer focus:outline-none"
                >
                  {/* Step Circle */}
                  <div className={`w-12 h-12 rounded-full flex items-center justify-center font-bold text-sm border-2 transition-all duration-300 ${
                    isActive 
                      ? 'bg-gradient-to-r from-cyan-500 to-blue-600 border-cyan-300 text-slate-950 scale-110 font-black shadow-[0_0_20px_rgba(6,182,212,0.35)]' 
                      : isCompleted 
                        ? 'bg-blue-950/40 border-blue-500/40 text-blue-300'
                        : 'bg-slate-950 border-slate-800 text-slate-500 hover:border-slate-700 hover:text-slate-300'
                  }`}>
                    {isCompleted ? (
                      <LucideIcon name="ShieldCheck" size={16} />
                    ) : (
                      <span>0{stepItem.step}</span>
                    )}
                  </div>
                  
                  {/* Step Label */}
                  <span className={`text-[10px] uppercase font-bold tracking-wider mt-2.5 transition-colors ${
                    isActive ? 'text-cyan-400' : 'text-slate-500 group-hover:text-slate-300'
                  }`}>
                    {stepItem.phase}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Phase Details Block */}
        <div className="bg-[#090d16]/75 backdrop-blur-md rounded-2xl border border-slate-800/80 p-6 sm:p-10 shadow-2xl relative overflow-hidden">
          <div className="absolute top-0 right-0 px-4 py-2 bg-cyan-500/10 border-b border-l border-cyan-500/20 text-[10px] font-mono tracking-widest uppercase text-cyan-400 rounded-bl-xl font-bold">
            Phase 0{activeData.step}: {activeData.phase}
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={activeStep}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.3 }}
              className="grid lg:grid-cols-12 gap-10 items-center text-left"
            >
              {/* Left Column - Phase Summary */}
              <div className="lg:col-span-7 space-y-5">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg bg-cyan-500/20 text-cyan-400 flex items-center justify-center">
                    <LucideIcon name={getStepIcon(activeData.step)} size={20} />
                  </div>
                  <span className="text-sm font-bold text-slate-400">
                    Step {activeData.step} of 7
                  </span>
                </div>

                <h3 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">
                  {activeData.title}
                </h3>
                
                <p className="text-base text-slate-300 leading-relaxed">
                  {activeData.description}
                </p>

                {/* Navigation arrows for timeline */}
                <div className="flex gap-3 pt-4">
                  <button
                    disabled={activeStep === 1}
                    onClick={() => setActiveStep(prev => prev - 1)}
                    className="p-2.5 rounded-lg border border-slate-800 bg-slate-900 text-slate-400 hover:text-white hover:bg-slate-800 disabled:opacity-40 disabled:cursor-not-allowed transition-all cursor-pointer"
                  >
                    <LucideIcon name="ChevronUp" className="-rotate-90" size={16} />
                  </button>
                  <button
                    disabled={activeStep === 7}
                    onClick={() => setActiveStep(prev => prev + 1)}
                    className="p-2.5 rounded-lg border border-slate-800 bg-slate-900 text-slate-400 hover:text-white hover:bg-slate-800 disabled:opacity-40 disabled:cursor-not-allowed transition-all cursor-pointer"
                  >
                    <LucideIcon name="ChevronDown" className="-rotate-90" size={16} />
                  </button>
                </div>
              </div>

              {/* Right Column - Deliverables Grid */}
              <div className="lg:col-span-5 bg-slate-950/80 border border-slate-800/80 rounded-xl p-6 space-y-6">
                <div>
                  <span className="text-[10px] font-bold text-slate-500 uppercase tracking-widest block mb-1">
                    Timeline Estimate
                  </span>
                  <div className="flex items-center gap-2 text-cyan-400 font-bold">
                    <LucideIcon name="Calendar" size={16} />
                    <span className="text-lg">{activeData.timeline}</span>
                  </div>
                </div>

                <div className="space-y-3.5">
                  <span className="text-[10px] font-bold text-slate-500 uppercase tracking-widest block">
                    Core Deliverables
                  </span>
                  
                  <div className="space-y-2.5">
                    {activeData.deliverables.map((del, i) => (
                      <div key={i} className="flex items-start gap-2 text-sm text-slate-300">
                        <span className="text-cyan-400 shrink-0 mt-1">
                          <LucideIcon name="ShieldCheck" size={14} />
                        </span>
                        <span>{del}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

            </motion.div>
          </AnimatePresence>
        </div>

      </div>
    </section>
  );
}
