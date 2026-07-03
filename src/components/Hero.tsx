import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import LucideIcon from './LucideIcon';

export default function Hero() {
  const [activeApp, setActiveApp] = useState<'fintech' | 'retail' | 'saas'>('fintech');

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  // Smartphone UI screens based on selection
  const renderAppScreen = () => {
    switch (activeApp) {
      case 'fintech':
        return (
          <motion.div
            key="fintech"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            className="flex flex-col h-full bg-slate-950 text-white font-sans p-4 justify-between"
          >
            {/* Header */}
            <div className="flex justify-between items-center border-b border-slate-800 pb-2">
              <span className="text-xs font-semibold tracking-wider text-slate-400">Xcelore Wallet</span>
              <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></div>
            </div>

            {/* Wallet Balance Card */}
            <div className="my-2 bg-gradient-to-br from-cyan-600 via-blue-600 to-slate-900 rounded-xl p-3 shadow-md relative overflow-hidden">
              <div className="absolute top-0 right-0 p-2 opacity-10">
                <LucideIcon name="Layers" size={60} />
              </div>
              <p className="text-[10px] text-slate-200">Available Balance</p>
              <h3 className="text-xl font-bold mt-1 tracking-tight">$45,280.95</h3>
              <div className="flex justify-between items-center mt-3 text-[9px] text-indigo-100">
                <span>**** 8940</span>
                <span className="bg-white/20 px-1.5 py-0.5 rounded text-[8px]">Premium</span>
              </div>
            </div>

            {/* Live Chart Placeholder */}
            <div className="bg-slate-900 border border-slate-800 rounded-lg p-2.5">
              <div className="flex justify-between items-center mb-1.5">
                <span className="text-[10px] text-slate-400">Weekly Activity</span>
                <span className="text-[9px] text-emerald-400 font-medium">+14.2%</span>
              </div>
              <div className="flex items-end gap-1.5 h-16 pt-2 justify-between">
                {[40, 65, 50, 85, 70, 95, 110].map((h, i) => (
                  <div key={i} className="flex-1 flex flex-col items-center gap-1">
                    <motion.div 
                      initial={{ height: 0 }}
                      animate={{ height: `${h}%` }}
                      transition={{ delay: i * 0.05, duration: 0.6 }}
                      className={`w-full rounded-t-xs ${i === 6 ? 'bg-indigo-400' : 'bg-slate-700'}`}
                    />
                  </div>
                ))}
              </div>
            </div>

            {/* Transaction Item */}
            <div className="space-y-1.5">
              <span className="text-[9px] text-slate-500 uppercase tracking-wider font-semibold">Transactions</span>
              <div className="flex justify-between items-center bg-slate-900/50 border border-slate-900 p-2 rounded-lg">
                <div className="flex items-center gap-2">
                  <div className="w-6 h-6 rounded-full bg-emerald-500/10 flex items-center justify-center text-emerald-400">
                    <LucideIcon name="DollarSign" size={12} />
                  </div>
                  <div>
                    <p className="text-[10px] font-medium">Stripe Payment</p>
                    <p className="text-[8px] text-slate-500">Processed successfully</p>
                  </div>
                </div>
                <span className="text-[10px] font-bold text-emerald-400">+$1,450.00</span>
              </div>
            </div>

            {/* Quick Action Button */}
            <button className="w-full bg-cyan-400 hover:bg-cyan-500 text-slate-950 text-[10px] py-1.5 rounded-lg font-bold transition-colors mt-2">
              Send Money
            </button>
          </motion.div>
        );

      case 'retail':
        return (
          <motion.div
            key="retail"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            className="flex flex-col h-full bg-white text-slate-900 font-sans p-4 justify-between"
          >
            {/* Header */}
            <div className="flex justify-between items-center border-b border-slate-100 pb-2">
              <span className="text-xs font-bold text-slate-800 tracking-tight">Apex Retail</span>
              <div className="relative">
                <LucideIcon name="ShoppingBag" size={14} className="text-slate-600" />
                <span className="absolute -top-1.5 -right-1.5 w-3 h-3 bg-rose-500 text-[7px] text-white rounded-full flex items-center justify-center">2</span>
              </div>
            </div>

            {/* Promo Banner */}
            <div className="bg-amber-50 rounded-xl p-2.5 border border-amber-100 my-1">
              <span className="text-[8px] bg-amber-500 text-white px-1.5 py-0.5 rounded font-bold uppercase tracking-wider">Summer Sale</span>
              <h4 className="text-[11px] font-bold text-amber-900 mt-1">Get 20% off all modern activewear</h4>
              <p className="text-[8px] text-amber-700 mt-0.5">Use code APEXSUMMER</p>
            </div>

            {/* Products Row */}
            <div className="grid grid-cols-2 gap-2 my-1">
              <div className="border border-slate-100 rounded-lg p-1.5 bg-slate-50/50">
                <div className="aspect-square bg-slate-200 rounded-md mb-1 relative overflow-hidden flex items-center justify-center text-slate-400">
                  <LucideIcon name="Smartphone" size={24} />
                  <span className="absolute top-1 left-1 text-[7px] bg-indigo-600 text-white px-1 rounded">New</span>
                </div>
                <h5 className="text-[9px] font-bold text-slate-800 truncate">Velo AirPod Case</h5>
                <div className="flex justify-between items-center mt-1">
                  <span className="text-[10px] font-bold text-indigo-600">$29.00</span>
                  <button className="p-1 bg-indigo-50 text-indigo-600 rounded-md hover:bg-indigo-100">
                    <LucideIcon name="ShoppingBag" size={10} />
                  </button>
                </div>
              </div>
              <div className="border border-slate-100 rounded-lg p-1.5 bg-slate-50/50">
                <div className="aspect-square bg-slate-200 rounded-md mb-1 relative overflow-hidden flex items-center justify-center text-slate-400">
                  <LucideIcon name="Compass" size={24} />
                </div>
                <h5 className="text-[9px] font-bold text-slate-800 truncate">Leather Tech Roll</h5>
                <div className="flex justify-between items-center mt-1">
                  <span className="text-[10px] font-bold text-indigo-600">$45.00</span>
                  <button className="p-1 bg-indigo-50 text-indigo-600 rounded-md hover:bg-indigo-100">
                    <LucideIcon name="ShoppingBag" size={10} />
                  </button>
                </div>
              </div>
            </div>

            {/* Store Alert Banner */}
            <div className="bg-slate-50 border border-slate-100 rounded-lg p-2 flex gap-2 items-center">
              <div className="w-5 h-5 rounded-full bg-rose-50 flex items-center justify-center text-rose-500">
                <LucideIcon name="Bell" size={10} />
              </div>
              <div className="flex-1">
                <p className="text-[8px] font-medium text-slate-800">Order #3910 Dispatched</p>
                <p className="text-[7px] text-slate-400">Arriving by Thursday, July 9</p>
              </div>
            </div>

            {/* Navigation tabs */}
            <div className="flex justify-around items-center border-t border-slate-100 pt-1.5 text-slate-400 text-[8px]">
              <div className="flex flex-col items-center text-indigo-600">
                <LucideIcon name="ShoppingBag" size={12} />
                <span>Shop</span>
              </div>
              <div className="flex flex-col items-center">
                <LucideIcon name="Compass" size={12} />
                <span>Explore</span>
              </div>
              <div className="flex flex-col items-center">
                <LucideIcon name="UserCheck" size={12} />
                <span>Account</span>
              </div>
            </div>
          </motion.div>
        );

      case 'saas':
        return (
          <motion.div
            key="saas"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            className="flex flex-col h-full bg-slate-900 text-slate-100 font-sans p-4 justify-between"
          >
            {/* Header */}
            <div className="flex justify-between items-center border-b border-slate-800 pb-2">
              <div className="flex items-center gap-1.5">
                <div className="w-4 h-4 rounded bg-indigo-500 flex items-center justify-center text-white font-black text-[9px]">S</div>
                <span className="text-xs font-bold text-white tracking-tight">SyncHQ CRM</span>
              </div>
              <LucideIcon name="Activity" size={12} className="text-emerald-400" />
            </div>

            {/* Quick Metrics */}
            <div className="grid grid-cols-2 gap-2 my-1.5">
              <div className="bg-slate-800/80 border border-slate-700/50 rounded-lg p-2 text-center">
                <span className="text-[7px] text-slate-400 uppercase tracking-wider block">MRR Growth</span>
                <span className="text-xs font-bold text-white">$14.8K</span>
                <span className="text-[7px] text-emerald-400 block mt-0.5">+24% MoM</span>
              </div>
              <div className="bg-slate-800/80 border border-slate-700/50 rounded-lg p-2 text-center">
                <span className="text-[7px] text-slate-400 uppercase tracking-wider block">Active Users</span>
                <span className="text-xs font-bold text-white">1,240</span>
                <span className="text-[7px] text-indigo-400 block mt-0.5">99.8% SLA</span>
              </div>
            </div>

            {/* Team Tasks */}
            <div className="space-y-1.5 my-1.5">
              <span className="text-[8px] text-slate-400 uppercase tracking-wider font-semibold block">Active Tasks</span>
              <div className="space-y-1">
                <div className="flex items-center justify-between bg-slate-800/40 p-1.5 rounded-md border border-slate-800">
                  <div className="flex items-center gap-1.5">
                    <input type="checkbox" defaultChecked className="rounded text-indigo-600 bg-slate-900 border-slate-700 text-[8px]" />
                    <span className="text-[9px] text-slate-300 line-through">Release AWS Lambda</span>
                  </div>
                  <span className="text-[7px] bg-slate-700 px-1 rounded text-slate-300">Dev</span>
                </div>
                <div className="flex items-center justify-between bg-slate-800/40 p-1.5 rounded-md border border-slate-800">
                  <div className="flex items-center gap-1.5">
                    <input type="checkbox" className="rounded text-indigo-600 bg-slate-900 border-slate-700 text-[8px]" />
                    <span className="text-[9px] text-slate-200 font-medium">Configure SSL Certs</span>
                  </div>
                  <span className="text-[7px] bg-rose-950 px-1 rounded text-rose-300 border border-rose-900/30">Urgent</span>
                </div>
              </div>
            </div>

            {/* Cloud Sync Status */}
            <div className="bg-emerald-950/20 border border-emerald-900/40 p-2 rounded-lg flex items-center justify-between">
              <div className="flex items-center gap-1.5">
                <LucideIcon name="Cloud" size={12} className="text-emerald-400" />
                <div>
                  <p className="text-[8px] font-bold text-emerald-300">Cloud API Engaged</p>
                  <p className="text-[7px] text-emerald-500">All databases synced</p>
                </div>
              </div>
              <span className="text-[7px] text-emerald-400 font-mono">14ms latency</span>
            </div>

            {/* Bottom Bar */}
            <button className="w-full bg-cyan-400 hover:bg-cyan-500 text-slate-950 text-[9px] py-1 rounded font-bold transition-colors mt-2">
              Access Full Dashboard
            </button>
          </motion.div>
        );
      default:
        return null;
    }
  };

  return (
    <section className="relative pt-24 pb-20 bg-gradient-to-b from-[#030712] via-[#090d16] to-[#030712] overflow-hidden border-b border-slate-900/60">
      {/* Background patterns */}
      <div className="absolute inset-0 z-0">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl"></div>
        <div className="absolute inset-0 bg-[radial-gradient(#ffffff05_1px,transparent_1px)] [background-size:16px_16px]"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Hero Left Content */}
          <div className="lg:col-span-7 space-y-6 text-left">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/20">
              <span className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse"></span>
              <span className="text-xs font-semibold text-cyan-300 uppercase tracking-wider">Premium Agency Grade</span>
            </div>

            <h1 id="hero-title" className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white tracking-tight leading-tight">
              Stay Ahead of the Competition with <span className="bg-gradient-to-r from-cyan-400 via-blue-400 to-indigo-400 bg-clip-text text-transparent">Mobile App Development Services</span>
            </h1>

            <p className="text-lg text-slate-300 max-w-xl leading-relaxed">
              We engineer secure, high-concurrency mobile software solutions from strategy to app store launch. Build cross-platform elegance with Flutter or native power with Swift and Kotlin, fully integrated with reliable cloud infrastructure.
            </p>

            <div className="flex flex-wrap gap-4 pt-2">
              <button
                onClick={() => scrollToSection('cost-estimator')}
                className="px-6 py-3 rounded-lg bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-slate-950 font-bold shadow-[0_0_15px_rgba(6,182,212,0.3)] hover:shadow-[0_0_25px_rgba(6,182,212,0.5)] transition-all flex items-center gap-2 cursor-pointer"
              >
                <LucideIcon name="Zap" size={16} />
                <span>Calculate App Budget</span>
              </button>
              
              <button
                onClick={() => scrollToSection('services-section')}
                className="px-6 py-3 rounded-lg bg-slate-900 hover:bg-slate-850 text-slate-200 border border-slate-800 hover:border-cyan-500/30 font-medium transition-all flex items-center gap-2 cursor-pointer"
              >
                <span>Explore Services</span>
                <LucideIcon name="ArrowRight" size={16} />
              </button>
            </div>

            {/* Trusted indicators */}
            <div className="pt-8 border-t border-slate-800/80 grid grid-cols-3 gap-4">
              <div>
                <p className="text-2xl sm:text-3xl font-black text-white">99%</p>
                <p className="text-xs text-slate-400 uppercase tracking-wider font-semibold">Success Delivery</p>
              </div>
              <div>
                <p className="text-2xl sm:text-3xl font-black text-cyan-400">100+</p>
                <p className="text-xs text-slate-400 uppercase tracking-wider font-semibold">Live Store Apps</p>
              </div>
              <div>
                <p className="text-2xl sm:text-3xl font-black text-blue-400">4.9★</p>
                <p className="text-xs text-slate-400 uppercase tracking-wider font-semibold">Client Rating</p>
              </div>
            </div>
          </div>

          {/* Hero Right Content - App Simulator Device */}
          <div className="lg:col-span-5 flex flex-col items-center">
            {/* Interactive Selector */}
            <div className="flex p-1 bg-slate-950/80 border border-slate-800/80 rounded-lg mb-6 max-w-xs w-full shadow-inner">
              <button
                onClick={() => setActiveApp('fintech')}
                className={`flex-1 py-2 text-xs font-bold rounded-md transition-all cursor-pointer ${
                  activeApp === 'fintech' ? 'bg-gradient-to-r from-cyan-500 to-blue-500 text-slate-950 font-extrabold shadow' : 'text-slate-400 hover:text-white'
                }`}
              >
                Fintech
              </button>
              <button
                onClick={() => setActiveApp('retail')}
                className={`flex-1 py-2 text-xs font-bold rounded-md transition-all cursor-pointer ${
                  activeApp === 'retail' ? 'bg-gradient-to-r from-cyan-500 to-blue-500 text-slate-950 font-extrabold shadow' : 'text-slate-400 hover:text-white'
                }`}
              >
                E-Commerce
              </button>
              <button
                onClick={() => setActiveApp('saas')}
                className={`flex-1 py-2 text-xs font-bold rounded-md transition-all cursor-pointer ${
                  activeApp === 'saas' ? 'bg-gradient-to-r from-cyan-500 to-blue-500 text-slate-950 font-extrabold shadow' : 'text-slate-400 hover:text-white'
                }`}
              >
                SaaS Admin
              </button>
            </div>

            {/* iPhone Device Container */}
            <div className="relative w-[280px] h-[560px] bg-slate-900 rounded-[45px] p-2.5 shadow-2xl border-4 border-slate-800 flex flex-col overflow-hidden group">
              {/* Device Bezel details */}
              <div className="absolute top-0 left-1/2 -translate-x-1/2 w-28 h-6 bg-slate-900 rounded-b-2xl z-50 flex items-center justify-center">
                {/* Speaker ear piece and camera notch */}
                <div className="w-10 h-1 bg-slate-800 rounded-full mb-1"></div>
                <div className="w-2.5 h-2.5 rounded-full bg-slate-950 absolute right-6 border border-slate-800"></div>
              </div>

              {/* Side buttons */}
              <div className="absolute left-[-4px] top-24 w-[4px] h-10 bg-slate-800 rounded-l"></div>
              <div className="absolute left-[-4px] top-38 w-[4px] h-10 bg-slate-800 rounded-l"></div>
              <div className="absolute right-[-4px] top-28 w-[4px] h-14 bg-slate-800 rounded-r"></div>

              {/* Screen Inner Frame */}
              <div className="w-full h-full rounded-[36px] overflow-hidden bg-slate-950 relative border border-slate-800/60 flex-1 pt-6 pb-2">
                <AnimatePresence mode="wait">
                  {renderAppScreen()}
                </AnimatePresence>
              </div>
            </div>

            <p className="text-xs text-slate-500 mt-4 italic font-medium">
              Click the tabs above to test interactive layout templates
            </p>
          </div>

        </div>
      </div>
    </section>
  );
}
