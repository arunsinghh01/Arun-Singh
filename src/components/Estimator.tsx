import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { estimatorFeatures } from '../data';
import LucideIcon from './LucideIcon';

interface EstimatorProps {
  onEstimateChange: (summary: {
    platforms: string[];
    features: string[];
    tier: string;
    estimatedCost: number;
    estimatedTime: number;
  }) => void;
}

export default function Estimator({ onEstimateChange }: EstimatorProps) {
  // Config state
  const [selectedPlatforms, setSelectedPlatforms] = useState<string[]>(['cross-platform']);
  const [selectedFeatures, setSelectedFeatures] = useState<string[]>(['auth', 'push']);
  const [designTier, setDesignTier] = useState<'mvp' | 'premium' | 'enterprise'>('premium');

  // Multipliers & base prices
  const baseCost = 8000;
  const baseTime = 25; // days

  const [totalCost, setTotalCost] = useState<number>(0);
  const [totalDays, setTotalDays] = useState<number>(0);

  // Recalculate cost and time
  useEffect(() => {
    let cost = baseCost;
    let days = baseTime;

    // Platform multiplier
    let platformMultiplier = 1;
    if (selectedPlatforms.includes('ios') && selectedPlatforms.includes('android')) {
      platformMultiplier = 1.8; // Dual Native
    } else if (selectedPlatforms.includes('cross-platform')) {
      platformMultiplier = 1.35; // Shared codebase
    } else if (selectedPlatforms.length > 0) {
      platformMultiplier = 1.0; // Single native platform
    }

    // Add selected features cost & time
    selectedFeatures.forEach(featId => {
      const featObj = estimatorFeatures.find(f => f.id === featId);
      if (featObj) {
        cost += featObj.costPoints;
        days += featObj.timeDays;
      }
    });

    // Apply platform multiplier
    cost = cost * platformMultiplier;
    days = days * (platformMultiplier * 0.9); // codebase efficiency offset

    // Apply design tier multipliers
    if (designTier === 'mvp') {
      cost *= 0.85;
      days *= 0.8;
    } else if (designTier === 'enterprise') {
      cost *= 1.45;
      days *= 1.35;
    }

    // Round values
    const finalCost = Math.round(cost / 100) * 100;
    const finalDays = Math.ceil(days / 5) * 5; // round to nearest 5 days

    setTotalCost(finalCost);
    setTotalDays(finalDays);

    // Communicate back to parent App for form sync
    onEstimateChange({
      platforms: selectedPlatforms,
      features: selectedFeatures,
      tier: designTier,
      estimatedCost: finalCost,
      estimatedTime: finalDays
    });
  }, [selectedPlatforms, selectedFeatures, designTier]);

  const togglePlatform = (p: string) => {
    if (p === 'cross-platform') {
      setSelectedPlatforms(['cross-platform']);
    } else {
      let updated = [...selectedPlatforms].filter(item => item !== 'cross-platform');
      if (updated.includes(p)) {
        updated = updated.filter(item => item !== p);
      } else {
        updated.push(p);
      }
      // Guarantee at least one platform is selected
      if (updated.length === 0) {
        updated = [p];
      }
      setSelectedPlatforms(updated);
    }
  };

  const toggleFeature = (fId: string) => {
    if (selectedFeatures.includes(fId)) {
      setSelectedFeatures(prev => prev.filter(id => id !== fId));
    } else {
      setSelectedFeatures(prev => [...prev, fId]);
    }
  };

  const selectAllFeatures = () => {
    setSelectedFeatures(estimatorFeatures.map(f => f.id));
  };

  const clearAllFeatures = () => {
    setSelectedFeatures([]);
  };

  const scrollToContact = () => {
    const el = document.getElementById('contact-cta');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="cost-estimator" className="py-20 bg-[#030712] border-b border-slate-900/60 text-white relative overflow-hidden">
      {/* Dynamic ambient lights */}
      <div className="absolute top-1/4 right-1/4 w-96 h-96 bg-cyan-600/5 rounded-full blur-3xl pointer-events-none"></div>
      <div className="absolute bottom-1/4 left-1/4 w-96 h-96 bg-blue-600/5 rounded-full blur-3xl pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header */}
        <div className="max-w-3xl mx-auto text-center mb-16">
          <span className="text-xs font-bold text-cyan-400 uppercase tracking-widest bg-cyan-500/10 border border-cyan-500/20 px-3 py-1 rounded-full">
            Interactive Planner
          </span>
          <h2 className="text-3xl sm:text-4xl font-black text-white tracking-tight mt-3 mb-4">
            Interactive Project Cost & Timeline Estimator
          </h2>
          <p className="text-lg text-slate-300 leading-relaxed">
            Select your target environment and features below. Our dynamic model calculates instant software estimates based on typical software engineering scopes.
          </p>
        </div>

        <div className="grid lg:grid-cols-12 gap-8 items-stretch">
          
          {/* Controls Panel (Left side, 7 cols) */}
          <div className="lg:col-span-7 space-y-8 text-left">
            
            {/* 1. Target Platform Selection */}
            <div className="space-y-3">
              <label className="text-sm font-bold text-slate-400 uppercase tracking-wider block">
                1. Select Target Platforms
              </label>
              <div className="grid sm:grid-cols-3 gap-3">
                <button
                  onClick={() => togglePlatform('cross-platform')}
                  className={`p-4 rounded-xl border text-left cursor-pointer transition-all ${
                    selectedPlatforms.includes('cross-platform')
                      ? 'bg-cyan-500/10 border-cyan-500/50 text-white shadow-[0_0_15px_rgba(6,182,212,0.15)]'
                      : 'bg-slate-950 border-slate-800 hover:border-slate-700 text-slate-300'
                  }`}
                >
                  <div className="flex justify-between items-center mb-2">
                    <LucideIcon name="Layers" className={selectedPlatforms.includes('cross-platform') ? 'text-cyan-400' : 'text-slate-500'} size={20} />
                    <span className="text-[10px] bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 px-1.5 py-0.5 rounded font-bold">
                      Recommended
                    </span>
                  </div>
                  <h4 className="font-bold text-sm tracking-tight">Cross-Platform</h4>
                  <p className="text-[11px] text-slate-400 mt-1 leading-normal">React Native / Flutter codebase (iOS + Android).</p>
                </button>

                <button
                  onClick={() => togglePlatform('ios')}
                  className={`p-4 rounded-xl border text-left cursor-pointer transition-all ${
                    selectedPlatforms.includes('ios') && !selectedPlatforms.includes('cross-platform')
                      ? 'bg-cyan-500/10 border-cyan-500/50 text-white shadow-[0_0_15px_rgba(6,182,212,0.15)]'
                      : 'bg-slate-950 border-slate-800 hover:border-slate-700 text-slate-300'
                  }`}
                >
                  <div className="flex justify-between items-center mb-2">
                    <LucideIcon name="Apple" className={selectedPlatforms.includes('ios') && !selectedPlatforms.includes('cross-platform') ? 'text-cyan-400' : 'text-slate-500'} size={20} />
                  </div>
                  <h4 className="font-bold text-sm tracking-tight">iOS Native</h4>
                  <p className="text-[11px] text-slate-400 mt-1 leading-normal">Swift & SwiftUI native hardware optimizations.</p>
                </button>

                <button
                  onClick={() => togglePlatform('android')}
                  className={`p-4 rounded-xl border text-left cursor-pointer transition-all ${
                    selectedPlatforms.includes('android') && !selectedPlatforms.includes('cross-platform')
                      ? 'bg-cyan-500/10 border-cyan-500/50 text-white shadow-[0_0_15px_rgba(6,182,212,0.15)]'
                      : 'bg-slate-950 border-slate-800 hover:border-slate-700 text-slate-300'
                  }`}
                >
                  <div className="flex justify-between items-center mb-2">
                    <LucideIcon name="Smartphone" className={selectedPlatforms.includes('android') && !selectedPlatforms.includes('cross-platform') ? 'text-cyan-400' : 'text-slate-500'} size={20} />
                  </div>
                  <h4 className="font-bold text-sm tracking-tight">Android Native</h4>
                  <p className="text-[11px] text-slate-400 mt-1 leading-normal">Kotlin & Compose native device integrity.</p>
                </button>
              </div>
            </div>

            {/* 2. Feature Selection */}
            <div className="space-y-4">
              <div className="flex justify-between items-end">
                <label className="text-sm font-bold text-slate-400 uppercase tracking-wider">
                  2. Select Desired Features
                </label>
                <div className="flex gap-3 text-xs">
                  <button onClick={selectAllFeatures} className="text-cyan-400 hover:text-cyan-300 cursor-pointer font-semibold">Select All</button>
                  <span className="text-slate-800">|</span>
                  <button onClick={clearAllFeatures} className="text-slate-500 hover:text-slate-400 cursor-pointer">Clear</button>
                </div>
              </div>

              <div className="grid sm:grid-cols-2 gap-3.5">
                {estimatorFeatures.map((feat) => {
                  const isChecked = selectedFeatures.includes(feat.id);
                  return (
                    <button
                      key={feat.id}
                      onClick={() => toggleFeature(feat.id)}
                      className={`p-3.5 rounded-xl border text-left transition-all flex gap-3 cursor-pointer items-start ${
                        isChecked 
                          ? 'bg-slate-900 border-cyan-500/40 text-white shadow-[0_0_15px_rgba(6,182,212,0.05)]' 
                          : 'bg-slate-950/80 border-slate-800/80 hover:border-slate-700 text-slate-400'
                      }`}
                    >
                      <div className={`p-1.5 rounded-lg shrink-0 ${isChecked ? 'bg-cyan-500/20 text-cyan-400' : 'bg-slate-900 text-slate-500'}`}>
                        <LucideIcon name={feat.icon} size={15} />
                      </div>
                      <div>
                        <div className="flex items-center gap-1.5 justify-between">
                          <h4 className={`font-bold text-xs ${isChecked ? 'text-white' : 'text-slate-200'}`}>{feat.name}</h4>
                          <span className="text-[9px] text-slate-500 font-mono font-bold">+${feat.costPoints}</span>
                        </div>
                        <p className="text-[10px] text-slate-400 mt-1 leading-normal">{feat.description}</p>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* 3. Design Premium Class */}
            <div className="space-y-3">
              <label className="text-sm font-bold text-slate-400 uppercase tracking-wider block">
                3. Select Quality Tier & Design Architecture
              </label>
              <div className="grid sm:grid-cols-3 gap-3">
                <button
                  onClick={() => setDesignTier('mvp')}
                  className={`p-4 rounded-xl border text-left cursor-pointer transition-all ${
                    designTier === 'mvp'
                      ? 'bg-cyan-500/10 border-cyan-500/50 text-white shadow-[0_0_15px_rgba(6,182,212,0.15)]'
                      : 'bg-slate-950 border-slate-800 hover:border-slate-700 text-slate-300'
                  }`}
                >
                  <h4 className="font-bold text-sm tracking-tight">Minimum Viable Product (MVP)</h4>
                  <p className="text-[10px] text-slate-400 mt-1 leading-normal">Standard components, basic branding, core offline mechanics, rapid launch.</p>
                </button>

                <button
                  onClick={() => setDesignTier('premium')}
                  className={`p-4 rounded-xl border text-left cursor-pointer transition-all ${
                    designTier === 'premium'
                      ? 'bg-cyan-500/10 border-cyan-500/50 text-white shadow-[0_0_15px_rgba(6,182,212,0.15)]'
                      : 'bg-slate-950 border-slate-800 hover:border-slate-700 text-slate-300'
                  }`}
                >
                  <h4 className="font-bold text-sm tracking-tight">Custom Premium Tier</h4>
                  <p className="text-[10px] text-slate-400 mt-1 leading-normal">Bespoke fluid animations, custom branded layouts, dynamic design systems.</p>
                </button>

                <button
                  onClick={() => setDesignTier('enterprise')}
                  className={`p-4 rounded-xl border text-left cursor-pointer transition-all ${
                    designTier === 'enterprise'
                      ? 'bg-cyan-500/10 border-cyan-500/50 text-white shadow-[0_0_15px_rgba(6,182,212,0.15)]'
                      : 'bg-slate-950 border-slate-800 hover:border-slate-700 text-slate-300'
                  }`}
                >
                  <h4 className="font-bold text-sm tracking-tight">Enterprise & Cloud Grade</h4>
                  <p className="text-[10px] text-slate-400 mt-1 leading-normal">High-performance database nesting, biometric firewalls, full scale microservices.</p>
                </button>
              </div>
            </div>

          </div>

          {/* Results Summary Box (Right side, 5 cols) */}
          <div className="lg:col-span-5 flex flex-col justify-between">
            <div className="bg-gradient-to-br from-slate-950 via-[#090d16] to-slate-950 border border-slate-800 rounded-2xl p-6 sm:p-8 text-left flex flex-col justify-between h-full shadow-2xl relative overflow-hidden">
              {/* background node */}
              <div className="absolute top-0 right-0 w-32 h-32 bg-cyan-500/10 rounded-full blur-2xl"></div>

              <div className="space-y-6">
                <div>
                  <span className="text-[10px] font-bold text-cyan-400 uppercase tracking-widest block mb-1">
                    Your Tailored Summary
                  </span>
                  <h3 className="text-xl font-bold tracking-tight text-white border-b border-slate-800/80 pb-3">
                    Project Calculation
                  </h3>
                </div>

                {/* Configuration Breakdown list */}
                <div className="space-y-3.5 text-xs">
                  <div className="flex justify-between items-center text-slate-400">
                    <span>Platforms Selected:</span>
                    <span className="font-bold text-white capitalize">
                      {selectedPlatforms.includes('cross-platform') 
                        ? 'Cross-Platform (iOS + Android)' 
                        : selectedPlatforms.join(' + ').toUpperCase()}
                    </span>
                  </div>

                  <div className="flex justify-between items-center text-slate-400">
                    <span>Branding & Layout:</span>
                    <span className="font-bold text-white capitalize">{designTier} Grade</span>
                  </div>

                  <div className="flex justify-between text-slate-400">
                    <span>Features Activated ({selectedFeatures.length}):</span>
                    <div className="text-right text-cyan-400 font-bold max-w-xs truncate">
                      {selectedFeatures.length === 0 ? 'None' : selectedFeatures.map(f => estimatorFeatures.find(obj => obj.id === f)?.name).join(', ')}
                    </div>
                  </div>
                </div>

                {/* Estimations Highlight Box */}
                <div className="bg-[#030712] border border-slate-850 rounded-xl p-5 grid grid-cols-2 gap-4 divide-x divide-slate-800">
                  <div className="space-y-1">
                    <span className="text-[10px] uppercase tracking-wider text-slate-500 font-bold">Cost Estimate</span>
                    <div className="text-2xl sm:text-3xl font-black text-cyan-400 tracking-tight">
                      ${totalCost.toLocaleString()}
                    </div>
                    <span className="text-[10px] text-cyan-400 font-medium block">SLA Protection</span>
                  </div>

                  <div className="space-y-1 pl-4">
                    <span className="text-[10px] uppercase tracking-wider text-slate-500 font-bold">Timeline Estimate</span>
                    <div className="text-2xl sm:text-3xl font-black text-cyan-400 tracking-tight">
                      {totalDays} Days
                    </div>
                    <span className="text-[10px] text-slate-400 block font-medium">Agile Sprints</span>
                  </div>
                </div>

                {/* Trust elements */}
                <div className="space-y-2 bg-slate-900/40 p-3 rounded-lg border border-slate-800 text-[10px] text-slate-400">
                  <div className="flex items-center gap-1.5">
                    <span className="text-cyan-400"><LucideIcon name="ShieldCheck" size={12} /></span>
                    <span>100% Intellectual Property transfer included</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <span className="text-cyan-400"><LucideIcon name="ShieldCheck" size={12} /></span>
                    <span>30-day post-launch support guarantee</span>
                  </div>
                </div>
              </div>

              {/* conversion button */}
              <div className="pt-6 border-t border-slate-800/80 mt-6">
                <button
                  onClick={scrollToContact}
                  className="w-full py-3.5 bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-slate-950 font-black text-xs rounded-xl shadow-lg shadow-cyan-500/20 hover:shadow-[0_0_25px_rgba(6,182,212,0.35)] transition-all flex items-center justify-center gap-2 cursor-pointer"
                >
                  <LucideIcon name="UserCheck" size={16} />
                  <span>Request Pitch & Quote</span>
                </button>
                <p className="text-[9px] text-slate-500 text-center mt-2.5">
                  Calculation results carry over to the contact form below.
                </p>
              </div>

            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
