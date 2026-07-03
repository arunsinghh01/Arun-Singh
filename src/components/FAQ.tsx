import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { faqsData } from '../data';
import LucideIcon from './LucideIcon';

export default function FAQ() {
  const [expandedIndex, setExpandedIndex] = useState<number | null>(null);
  const [activeCategory, setActiveCategory] = useState<string>('All');

  const categories = ['All', 'General', 'Development', 'Process', 'Support'];

  const filteredFaqs = activeCategory === 'All'
    ? faqsData
    : faqsData.filter(f => f.category === activeCategory || (activeCategory === 'Support' && f.category === 'Ownership & IP'));

  const toggleFAQ = (index: number) => {
    setExpandedIndex(expandedIndex === index ? null : index);
  };

  return (
    <section id="faq-section" className="py-20 bg-[#030712] border-b border-slate-900/60 relative overflow-hidden">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center mb-16">
          <span className="text-xs font-bold text-cyan-400 uppercase tracking-widest bg-cyan-500/10 border border-cyan-500/20 px-3 py-1 rounded-full">
            Inquiries
          </span>
          <h2 className="text-3xl sm:text-4xl font-black text-white tracking-tight mt-3 mb-4">
            Frequently Asked Questions
          </h2>
          <p className="text-base sm:text-lg text-slate-300 leading-relaxed max-w-2xl mx-auto">
            Everything you need to know about our pricing models, contract protections, native strategies, and publishing steps.
          </p>
        </div>

        {/* Categories Tab selector */}
        <div className="flex flex-wrap gap-2 justify-center mb-8">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => {
                setActiveCategory(cat);
                setExpandedIndex(null);
              }}
              className={`px-4 py-2 rounded-lg text-xs font-bold border transition-all cursor-pointer ${
                activeCategory === cat
                  ? 'bg-cyan-500/10 text-cyan-400 border-cyan-500/50 shadow-[0_0_15px_rgba(6,182,212,0.15)]'
                  : 'bg-slate-950 hover:bg-[#090d16] text-slate-400 border-slate-800'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Accordions Stack */}
        <div className="space-y-3.5 text-left">
          {filteredFaqs.map((faq, idx) => {
            const isExpanded = expandedIndex === idx;
            return (
              <div
                key={idx}
                className="bg-[#090d16]/40 border border-slate-900/60 rounded-xl overflow-hidden transition-all duration-300 hover:border-cyan-500/30"
              >
                <button
                  onClick={() => toggleFAQ(idx)}
                  className="w-full p-5 flex justify-between items-center gap-4 cursor-pointer text-left focus:outline-none"
                >
                  <span className="font-bold text-sm sm:text-base text-white">
                    {faq.question}
                  </span>
                  <div className={`w-6 h-6 rounded-full flex items-center justify-center shrink-0 transition-all ${
                    isExpanded ? 'bg-cyan-500/20 text-cyan-400 rotate-180' : 'bg-slate-900 text-slate-400'
                  }`}>
                    <LucideIcon name="ChevronDown" size={14} />
                  </div>
                </button>

                <AnimatePresence initial={false}>
                  {isExpanded && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.25, ease: 'easeInOut' }}
                    >
                      <div className="px-5 pb-5 pt-1 text-xs sm:text-sm text-slate-400 border-t border-slate-900/40 leading-relaxed">
                        {faq.answer}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>

        {/* FAQ Support Callout */}
        <p className="text-center text-xs text-slate-500 mt-10">
          Have an architectural or compliance question not covered here?{' '}
          <button
            onClick={() => {
              const el = document.getElementById('contact-cta');
              if (el) el.scrollIntoView({ behavior: 'smooth' });
            }}
            className="text-cyan-400 hover:text-cyan-300 font-bold cursor-pointer underline"
          >
            Get directly in touch with our tech lead
          </button>
        </p>

      </div>
    </section>
  );
}
