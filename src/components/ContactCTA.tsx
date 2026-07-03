import React, { useState } from 'react';
import { motion } from 'motion/react';
import LucideIcon from './LucideIcon';

interface EstimateSummary {
  platforms: string[];
  features: string[];
  tier: string;
  estimatedCost: number;
  estimatedTime: number;
}

interface ContactCTAProps {
  estimateSummary: EstimateSummary | null;
}

export default function ContactCTA({ estimateSummary }: ContactCTAProps) {
  // Form State
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    phone: '',
    message: '',
    timeSlot: 'july-03-morning'
  });

  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email) return;

    setSubmitting(true);
    // Simulate API delay
    setTimeout(() => {
      setSubmitting(false);
      setSubmitted(true);
    }, 1200);
  };

  const timeSlots = [
    { id: 'morning-1', label: 'Tomorrow morning (9:00 AM - 11:00 AM)', active: true },
    { id: 'afternoon-1', label: 'Tomorrow afternoon (2:00 PM - 4:00 PM)', active: false },
    { id: 'next-week', label: 'Next Tuesday (10:00 AM)', active: false }
  ];

  return (
    <section id="contact-cta" className="py-20 bg-[#030712] text-white relative overflow-hidden">
      {/* Background gradients */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-cyan-500/10 rounded-full blur-3xl pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-8 items-stretch">
          
          {/* Left Column - Copy & Scheduler Mock */}
          <div className="lg:col-span-5 flex flex-col justify-between text-left space-y-8">
            <div className="space-y-4">
              <span className="text-xs font-bold text-cyan-400 uppercase tracking-widest bg-cyan-500/10 border border-cyan-500/20 px-3 py-1 rounded-full">
                Get In Touch
              </span>
              
              <h2 className="text-3xl sm:text-4xl font-black text-white tracking-tight">
                Let's scope your mobile application together
              </h2>
              
              <p className="text-base text-slate-300 leading-relaxed">
                Connect with our software architects to convert your project estimation into an active developer roadmap. We will sign an NDA immediately to secure your intellectual properties.
              </p>
            </div>

            {/* Live Scoping details */}
            <div className="space-y-4 bg-[#090d16]/70 border border-slate-800/80 rounded-xl p-5 backdrop-blur-md">
              <span className="text-[10px] font-bold text-slate-500 uppercase tracking-widest block">
                What happens next?
              </span>
              
              <div className="space-y-3.5 text-xs text-slate-300">
                <div className="flex items-start gap-3">
                  <div className="w-5 h-5 rounded bg-cyan-500/20 text-cyan-400 flex items-center justify-center font-bold shrink-0">1</div>
                  <p><strong>15-Min Scoping Call</strong>: We clarify your legacy backend frameworks and sensor needs.</p>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-5 h-5 rounded bg-cyan-500/20 text-cyan-400 flex items-center justify-center font-bold shrink-0">2</div>
                  <p><strong>Architectural Blueprint</strong>: You receive an official tech proposal, tech stack checklist, and Sprint timeline within 48 hours.</p>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-5 h-5 rounded bg-cyan-500/20 text-cyan-400 flex items-center justify-center font-bold shrink-0">3</div>
                  <p><strong>Sprint Initialization</strong>: We boot development using isolated git tracks with full visual client updates.</p>
                </div>
              </div>
            </div>

            {/* Contact stats */}
            <div className="flex gap-6 items-center text-xs text-slate-400 font-mono">
              <span className="flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-emerald-500"></span>
                Response under 4 hours
              </span>
              <span className="text-slate-700">|</span>
              <span className="flex items-center gap-1.5">
                <LucideIcon name="Shield" className="text-cyan-400" size={14} />
                Strict NDA Protection
              </span>
            </div>
          </div>

          {/* Right Column - Interactive Form & Estimation Sync */}
          <div className="lg:col-span-7 bg-[#090d16]/75 backdrop-blur-md border border-slate-800/80 rounded-2xl p-6 sm:p-10 shadow-2xl relative text-left">
            {submitted ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="flex flex-col items-center justify-center text-center h-full py-12 space-y-4"
              >
                <div className="w-16 h-16 rounded-full bg-cyan-500/20 text-cyan-400 flex items-center justify-center shadow-lg">
                  <LucideIcon name="ShieldCheck" size={32} />
                </div>
                <h3 className="text-2xl font-bold tracking-tight">Proposal Request Received!</h3>
                <p className="text-sm text-slate-300 max-w-md leading-relaxed">
                  Thank you, <strong>{formData.name}</strong>. Our mobile development architect will contact you at <strong>{formData.email}</strong> to deliver your tailored scope of work under NDA.
                </p>
                {estimateSummary && (
                  <div className="bg-slate-950 p-4 rounded-xl border border-slate-800 text-xs text-left max-w-sm w-full mt-4">
                    <span className="text-[10px] text-slate-500 uppercase tracking-widest block mb-1">Estimated Configuration Saved</span>
                    <div className="flex justify-between font-mono">
                      <span>Total Estimate:</span>
                      <span className="text-cyan-400 font-bold">${estimateSummary.estimatedCost.toLocaleString()}</span>
                    </div>
                  </div>
                )}
                <button
                  onClick={() => setSubmitted(false)}
                  className="mt-6 px-4 py-2 bg-slate-850 hover:bg-slate-800 rounded-lg text-xs font-semibold border border-slate-700 text-slate-300 cursor-pointer"
                >
                  Edit details
                </button>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <h3 className="text-xl font-bold tracking-tight">Request Scoping Proposal</h3>
                  <p className="text-xs text-slate-400 mt-1">Submit your contact info to register this configuration with our architects.</p>
                </div>

                {/* Estimate Summary Sync Banner */}
                {estimateSummary && (
                  <div className="bg-slate-950 p-3.5 rounded-xl border border-cyan-500/20 flex justify-between items-center text-xs">
                    <div className="flex items-center gap-2">
                      <div className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse"></div>
                      <span className="text-slate-300 font-medium">Estimator active: {estimateSummary.platforms.join(' + ').toUpperCase()}</span>
                    </div>
                    <span className="font-bold text-cyan-300 font-mono text-sm">
                      ${estimateSummary.estimatedCost.toLocaleString()} ({estimateSummary.estimatedTime} days)
                    </span>
                  </div>
                )}

                <div className="grid sm:grid-cols-2 gap-4">
                  {/* Name */}
                  <div className="space-y-1.5">
                    <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">Full Name</label>
                    <input
                      required
                      type="text"
                      placeholder="Jane Doe"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full bg-slate-950 border border-slate-800 hover:border-slate-700 focus:border-cyan-500/80 focus:ring-1 focus:ring-cyan-500/40 rounded-lg px-3 py-2 text-xs sm:text-sm text-white placeholder-slate-600 outline-none transition-all"
                    />
                  </div>

                  {/* Email */}
                  <div className="space-y-1.5">
                    <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">Corporate Email</label>
                    <input
                      required
                      type="email"
                      placeholder="jane@company.com"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full bg-slate-950 border border-slate-800 hover:border-slate-700 focus:border-cyan-500/80 focus:ring-1 focus:ring-cyan-500/40 rounded-lg px-3 py-2 text-xs sm:text-sm text-white placeholder-slate-600 outline-none transition-all"
                    />
                  </div>
                </div>

                <div className="grid sm:grid-cols-2 gap-4">
                  {/* Company */}
                  <div className="space-y-1.5">
                    <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">Company Name</label>
                    <input
                      type="text"
                      placeholder="Acme Corp"
                      value={formData.company}
                      onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                      className="w-full bg-slate-950 border border-slate-800 hover:border-slate-700 focus:border-cyan-500/80 focus:ring-1 focus:ring-cyan-500/40 rounded-lg px-3 py-2 text-xs sm:text-sm text-white placeholder-slate-600 outline-none transition-all"
                    />
                  </div>

                  {/* Phone */}
                  <div className="space-y-1.5">
                    <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">Contact Phone (Optional)</label>
                    <input
                      type="tel"
                      placeholder="+1 (555) 019-2834"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      className="w-full bg-slate-950 border border-slate-800 hover:border-slate-700 focus:border-cyan-500/80 focus:ring-1 focus:ring-cyan-500/40 rounded-lg px-3 py-2 text-xs sm:text-sm text-white placeholder-slate-600 outline-none transition-all"
                    />
                  </div>
                </div>

                {/* Scoping Call Time slot choice */}
                <div className="space-y-1.5">
                  <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">Proposed Consultation Slot</label>
                  <select
                    value={formData.timeSlot}
                    onChange={(e) => setFormData({ ...formData, timeSlot: e.target.value })}
                    className="w-full bg-slate-950 border border-slate-800 hover:border-slate-700 focus:border-cyan-500/80 focus:ring-1 focus:ring-cyan-500/40 rounded-lg px-3 py-2 text-xs sm:text-sm text-white outline-none transition-all"
                  >
                    {timeSlots.map(slot => (
                      <option key={slot.id} value={slot.id}>{slot.label}</option>
                    ))}
                  </select>
                </div>

                {/* Custom Message */}
                <div className="space-y-1.5">
                  <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">Project Overview / Notes</label>
                  <textarea
                    rows={3}
                    placeholder="Briefly describe your targets or existing systems..."
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="w-full bg-slate-950 border border-slate-800 hover:border-slate-700 focus:border-cyan-500/80 focus:ring-1 focus:ring-cyan-500/40 rounded-lg px-3 py-2 text-xs sm:text-sm text-white placeholder-slate-600 outline-none transition-all resize-none"
                  />
                </div>

                {/* Terms notification */}
                <p className="text-[10px] text-slate-500">
                  By submitting this request, you agree to secure transmission parameters and instant NDA validation.
                </p>

                {/* Submit button */}
                <button
                  type="submit"
                  disabled={submitting}
                  className="w-full py-3.5 bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-slate-950 font-black text-xs sm:text-sm rounded-xl shadow-lg shadow-cyan-500/10 hover:shadow-[0_0_25px_rgba(6,182,212,0.35)] transition-all flex items-center justify-center gap-2 cursor-pointer"
                >
                  {submitting ? (
                    <div className="w-5 h-5 border-2 border-slate-950 border-t-transparent rounded-full animate-spin"></div>
                  ) : (
                    <>
                      <LucideIcon name="ShieldCheck" size={16} />
                      <span>Submit and Lock NDA Scoping Session</span>
                    </>
                  )}
                </button>
              </form>
            )}
          </div>

        </div>
      </div>
    </section>
  );
}
