import React, { useState } from 'react';
import { motion } from 'motion/react';
import LucideIcon from './LucideIcon';

interface FeatureComparison {
  title: string;
  description: string;
  webScore: number; // 1-5
  appScore: number; // 1-5
  webText: string;
  appText: string;
}

export default function Introduction() {
  const [activeFeature, setActiveFeature] = useState<number>(0);

  const comparisons: FeatureComparison[] = [
    {
      title: 'Customer Retention & Visibility',
      description: 'Your brand sits permanently on the user’s home screen, reinforcing recognition and loyalty 24/7.',
      webScore: 2,
      appScore: 5,
      webText: 'Hidden in browser tabs, highly prone to bounce.',
      appText: 'Constant brand touchpoint on home dock with unread badge counters.'
    },
    {
      title: 'Engagement via Push Notifications',
      description: 'Direct, segmented, and scheduled notifications that yield up to 88% higher open rates than standard emails.',
      webScore: 1,
      appScore: 5,
      webText: 'Extremely restricted on iOS, low user consent.',
      appText: 'High click-through native alerts with custom media and geo-fenced triggers.'
    },
    {
      title: 'Offline Functionality',
      description: 'Allow clients to browse catalogs, log actions, and access core utilities even in remote areas without internet.',
      webScore: 1,
      appScore: 4.5,
      webText: 'Completely inaccessible without stable network connection.',
      appText: 'Local SQLite/Firestore syncing allows seamless offline usage.'
    },
    {
      title: 'Speed & Interaction Performance',
      description: 'Compiled bytecode running natively on physical GPUs provides flawless 120Hz render cycles and liquid-smooth transitions.',
      webScore: 3,
      appScore: 5,
      webText: 'Heavy JavaScript execution, prone to DOM lag and initial layout shifts.',
      appText: 'Optimized compiled native code with smooth asynchronous file/image rendering.'
    },
    {
      title: 'Hardware & Biometric Integration',
      description: 'Instantly lock transactions with FaceID, track logistics via GPS, or map physical spaces using device cameras.',
      webScore: 2,
      appScore: 5,
      webText: 'Standard sandboxed APIs block close hardware control.',
      appText: 'Seamless access to FaceID, CoreBluetooth, camera sensors, and secure elements.'
    }
  ];

  return (
    <section id="introduction-section" className="py-20 bg-[#030712] border-b border-slate-900/60 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* H2 Title */}
        <div className="max-w-3xl mx-auto text-center mb-16">
          <span className="text-xs font-bold text-cyan-400 uppercase tracking-widest bg-cyan-500/10 border border-cyan-500/20 px-3 py-1 rounded-full">
            The Digital Shift
          </span>
          <h2 className="text-3xl sm:text-4xl font-black text-white tracking-tight mt-3 mb-4">
            Why your business needs a custom mobile application
          </h2>
          <p className="text-lg text-slate-400 leading-relaxed">
            In today's digital economy, mobile responsiveness is no longer enough. Your audience expects hyper-personalized, ultra-secure, and instantaneous touchpoints that web browsers simply cannot offer.
          </p>
        </div>

        {/* Dynamic Comparison Console */}
        <div className="grid lg:grid-cols-12 gap-10 items-center bg-slate-900/30 backdrop-blur-md p-6 sm:p-10 rounded-2xl border border-slate-800/80 shadow-[0_0_30px_rgba(6,182,212,0.03)] relative overflow-hidden">
          
          {/* List of Features */}
          <div className="lg:col-span-5 space-y-3">
            <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-4 pl-1">
              Select Key Comparative Advantage
            </h3>
            {comparisons.map((item, index) => (
              <button
                key={index}
                onClick={() => setActiveFeature(index)}
                className={`w-full text-left p-4 rounded-xl transition-all border flex gap-3 cursor-pointer ${
                  activeFeature === index
                    ? 'bg-cyan-950/40 text-white border-cyan-500/40 shadow-[0_0_15px_rgba(6,182,212,0.1)]'
                    : 'bg-slate-950/40 hover:bg-slate-900/60 text-slate-300 border-slate-900 hover:border-slate-800'
                }`}
              >
                <div className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 ${
                  activeFeature === index ? 'bg-cyan-500/20 text-cyan-400' : 'bg-slate-900 text-cyan-400'
                }`}>
                  <LucideIcon name={
                    index === 0 ? 'Fingerprint' : 
                    index === 1 ? 'Bell' : 
                    index === 2 ? 'Cloud' : 
                    index === 3 ? 'Zap' : 'Cpu'
                  } size={16} />
                </div>
                <div>
                  <h4 className="font-bold text-sm tracking-tight">{item.title}</h4>
                  <p className={`text-xs mt-1 truncate max-w-xs ${activeFeature === index ? 'text-slate-200' : 'text-slate-400'}`}>
                    {item.description}
                  </p>
                </div>
              </button>
            ))}
          </div>

          {/* Interactive Feature Deep Dive Visual Card */}
          <div className="lg:col-span-7 bg-[#090d16]/90 border border-slate-800/80 rounded-2xl p-6 sm:p-8 text-white min-h-[380px] flex flex-col justify-between relative overflow-hidden">
            {/* Ambient glows */}
            <div className="absolute top-0 right-0 w-36 h-36 bg-cyan-500/10 rounded-full blur-2xl"></div>
            <div className="absolute bottom-0 left-0 w-36 h-36 bg-blue-500/10 rounded-full blur-2xl"></div>

            {/* Header */}
            <div>
              <div className="flex justify-between items-center mb-6">
                <span className="text-[10px] uppercase font-bold text-cyan-400 tracking-widest">
                  Performance Metric Matrix
                </span>
                <span className="text-[10px] text-slate-500 font-mono">
                  ACTIVE ANALYSIS
                </span>
              </div>

              <h4 className="text-xl font-bold tracking-tight mb-2">
                {comparisons[activeFeature].title}
              </h4>
              <p className="text-sm text-slate-300 leading-relaxed mb-6">
                {comparisons[activeFeature].description}
              </p>
            </div>

            {/* Matrix Comparison Visual */}
            <div className="space-y-6">
              
              {/* Responsive Web Bar */}
              <div className="space-y-2">
                <div className="flex justify-between text-xs font-semibold">
                  <span className="text-slate-400 flex items-center gap-1.5">
                    <span className="w-2 h-2 rounded-full bg-slate-600"></span>
                    Responsive Mobile Website
                  </span>
                  <span className="text-slate-400">{comparisons[activeFeature].webScore}/5</span>
                </div>
                <div className="h-2 w-full bg-slate-800 rounded-full overflow-hidden">
                  <motion.div 
                    initial={{ width: 0 }}
                    animate={{ width: `${(comparisons[activeFeature].webScore / 5) * 100}%` }}
                    transition={{ duration: 0.5 }}
                    className="h-full bg-slate-600"
                  />
                </div>
                <p className="text-[11px] text-slate-400 italic">
                  "{comparisons[activeFeature].webText}"
                </p>
              </div>

              {/* Custom Mobile App Bar */}
              <div className="space-y-2">
                <div className="flex justify-between text-xs font-semibold">
                  <span className="text-cyan-400 flex items-center gap-1.5">
                    <span className="w-2 h-2 rounded-full bg-cyan-400"></span>
                    Custom Native / Cross-Platform App
                  </span>
                  <span className="text-cyan-400">{comparisons[activeFeature].appScore}/5</span>
                </div>
                <div className="h-2.5 w-full bg-slate-900 rounded-full overflow-hidden">
                  <motion.div 
                    initial={{ width: 0 }}
                    animate={{ width: `${(comparisons[activeFeature].appScore / 5) * 100}%` }}
                    transition={{ duration: 0.5 }}
                    className="h-full bg-gradient-to-r from-cyan-400 to-blue-500"
                  />
                </div>
                <p className="text-[11px] text-cyan-300 font-medium">
                  "{comparisons[activeFeature].appText}"
                </p>
              </div>

            </div>

            {/* Value Prompt */}
            <div className="mt-8 border-t border-slate-800/80 pt-4 flex justify-between items-center text-xs">
              <span className="text-slate-500">Business impact:</span>
              <span className="font-bold text-cyan-400 flex items-center gap-1">
                <LucideIcon name="TrendingUp" size={14} />
                <span>Up to 3x higher direct conversions</span>
              </span>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
