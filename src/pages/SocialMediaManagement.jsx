import { useState } from "react";
import { Link } from "react-router-dom";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { smmPlatforms, smmStrategy, smmStats, smmFaqs } from "../data/socialMediaManagement";

/* ── SVG Icon Maps ── */
const platformIcons = {
  facebook: <svg className="w-6 h-6 text-white" viewBox="0 0 24 24" fill="currentColor"><path d="M18 2h-3a5 5 0 00-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 011-1h3z"/></svg>,
  instagram: <svg className="w-6 h-6 text-white" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}><rect x="2" y="2" width="20" height="20" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1112.63 8 4 4 0 0116 11.37z"/><path d="M17.5 6.5h.01"/></svg>,
  linkedin: <svg className="w-6 h-6 text-white" viewBox="0 0 24 24" fill="currentColor"><path d="M16 8a6 6 0 016 6v7h-4v-7a2 2 0 00-4 0v7h-4v-7a6 6 0 016-6zM2 9h4v12H2zM4 2a2 2 0 100 4 2 2 0 000-4z"/></svg>,
  twitter: <svg className="w-6 h-6 text-white" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}><circle cx="12" cy="12" r="1"/><path d="M23 3a10.9 10.9 0 01-3.14 1.53A4.48 4.48 0 0012.07 8v1A10.66 10.66 0 013 4s-4 9 5 13a11.64 11.64 0 01-7 2c9 5 20 0 20-11.5 0-.28-.03-.56-.08-.83A7.72 7.72 0 0023 3z"/></svg>,
  youtube: <svg className="w-6 h-6 text-white" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}><path d="M22.54 6.42a2.78 2.78 0 00-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 00-1.94 2A29 29 0 001 11.75a29 29 0 00.46 5.33A2.78 2.78 0 003.4 19.1c1.72.46 8.6.46 8.6.46s6.88 0 8.6-.46a2.78 2.78 0 001.94-2 29 29 0 00.46-5.25 29 29 0 00-.46-5.43z"/><path d="M9.75 15.02l5.75-3.27-5.75-3.27v6.54z"/></svg>,
  tiktok: <svg className="w-6 h-6 text-white" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}><path d="M9 12a4 4 0 104 4V4a5 5 0 005 5"/></svg>,
  snapchat: <svg className="w-6 h-6 text-white" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}><path d="M21 11c0 5.25-3.75 9.75-9 9.75S3 16.25 3 11c0-4.5 3-8.25 9-8.25s9 3.75 9 8.25z"/><path d="M8 14s1.5 2 4 2 4-2 4-2"/></svg>,
  quora: <svg className="w-6 h-6 text-white" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}><circle cx="12" cy="12" r="10"/><path d="M9.09 9a3 3 0 015.83 1c0 2-3 3-3 3M12 17h.01"/></svg>,
  reddit: <svg className="w-6 h-6 text-white" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}><path d="M21 15a2 2 0 01-2 2H7l-4 4V5a2 2 0 012-2h14a2 2 0 012 2z"/></svg>,
  pinterest: <svg className="w-6 h-6 text-white" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2z"/><path d="M12 6v12M8 10l4-4 4 4"/></svg>,
};

const strategyIcons = {
  content: <svg className="w-6 h-6 text-brand-red" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}><path strokeLinecap="round" strokeLinejoin="round" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"/></svg>,
  scheduling: <svg className="w-6 h-6 text-brand-red" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}><rect x="3" y="4" width="18" height="18" rx="2" ry="2"/><path d="M16 2v4M8 2v4M3 10h18"/></svg>,
  community: <svg className="w-6 h-6 text-brand-red" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}><path strokeLinecap="round" strokeLinejoin="round" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z"/></svg>,
  reputation: <svg className="w-6 h-6 text-brand-red" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}><path strokeLinecap="round" strokeLinejoin="round" d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z"/></svg>,
  analytics: <svg className="w-6 h-6 text-brand-red" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}><path strokeLinecap="round" strokeLinejoin="round" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"/></svg>,
  growth: <svg className="w-6 h-6 text-brand-red" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}><path strokeLinecap="round" strokeLinejoin="round" d="M13 10V3L4 14h7v7l9-11h-7z"/></svg>,
};

const statIcons = {
  growth: <svg className="w-6 h-6 text-brand-red" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6"/></svg>,
  users: <svg className="w-6 h-6 text-brand-red" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z"/></svg>,
  heart: <svg className="w-6 h-6 text-brand-red" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"/></svg>,
  support: <svg className="w-6 h-6 text-brand-red" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M13 10V3L4 14h7v7l9-11h-7z"/></svg>,
};

/* ── FAQ Accordion ── */
const FaqItem = ({ q, a }) => {
  const [open, setOpen] = useState(false);
  return (
    <div className="bg-white rounded-2xl border border-gray-100 overflow-hidden transition-all duration-300 hover:shadow-md">
      <button onClick={() => setOpen(!open)} className="w-full flex items-center justify-between px-8 py-6 text-left">
        <span className="text-[15px] font-bold text-[#1a1f2c] pr-4">{q}</span>
        <svg className={`w-5 h-5 text-[#E53935] shrink-0 transition-transform duration-300 ${open ? "rotate-180" : ""}`} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7"/></svg>
      </button>
      <div className={`overflow-hidden transition-all duration-300 ${open ? "max-h-60 pb-6" : "max-h-0"}`}>
        <p className="px-8 text-gray-500 leading-relaxed text-[15px]">{a}</p>
      </div>
    </div>
  );
};

/* ── Hero Form ── */
const HeroForm = () => {
  const [form, setForm] = useState({ name: "", email: "", phone: "", url: "", platform: "", goals: "" });
  const handleSubmit = (e) => { e.preventDefault(); alert("Thank you! We'll contact you within 24 hours."); setForm({ name: "", email: "", phone: "", url: "", platform: "", goals: "" }); };
  const inputCls = "w-full px-4 py-3 border border-gray-200 rounded-lg text-brand-dark placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-brand-red/20 focus:border-brand-red transition-all text-sm";
  return (
    <div className="bg-white rounded-[24px] shadow-2xl p-8 lg:p-10">
      <h3 className="text-[22px] font-bold text-brand-dark mb-1">Free Social Media Audit</h3>
      <p className="text-sm text-gray-500 mb-8">Get expert insights on how to improve your social media presence</p>
      <form onSubmit={handleSubmit} className="space-y-4">
        <input type="text" placeholder="Your Name *" required value={form.name} onChange={e => setForm({...form, name: e.target.value})} className={inputCls}/>
        <input type="email" placeholder="Business Email *" required value={form.email} onChange={e => setForm({...form, email: e.target.value})} className={inputCls}/>
        <input type="tel" placeholder="Phone Number" value={form.phone} onChange={e => setForm({...form, phone: e.target.value})} className={inputCls}/>
        <input type="text" placeholder="Current Social Media Handle" value={form.url} onChange={e => setForm({...form, url: e.target.value})} className={inputCls}/>
        <select value={form.platform} onChange={e => setForm({...form, platform: e.target.value})} className={`${inputCls} ${!form.platform ? "text-gray-400" : ""}`}>
          <option value="">Select Your Industry</option>
          <option>Technology</option><option>E-commerce</option><option>Healthcare</option>
          <option>Real Estate</option><option>Finance</option><option>Other</option>
        </select>
        <textarea placeholder="What are your social media goals?" rows={3} value={form.goals} onChange={e => setForm({...form, goals: e.target.value})} className={`${inputCls} resize-none`}/>
        <div className="pt-2">
          <button type="submit" className="w-full flex items-center justify-center gap-2 px-8 py-3.5 bg-[#E53935] text-white text-sm font-semibold rounded-lg hover:bg-brand-red-dark transition-all duration-300">
            Get Free Audit
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8"/></svg>
          </button>
        </div>
        <p className="text-center text-[11px] text-gray-500 mt-4">Comprehensive audit delivered within 48 hours. No commitment required.</p>
      </form>
    </div>
  );
};

/* ══════════════ PAGE ══════════════ */
const SocialMediaManagement = () => {
  return (
    <div className="min-h-screen">
      <Navbar />

      {/* 1. HERO */}
      <section className="relative pt-24 pb-20 lg:pt-32 lg:pb-24 bg-[#10141f] overflow-hidden">
        {/* Subtle dot pattern & glow */}
        <div className="absolute inset-0 bg-[radial-gradient(#252b3b_1px,transparent_1px)] [background-size:24px_24px] opacity-40"></div>
        <div className="absolute top-1/4 left-0 w-[600px] h-[600px] bg-brand-red/20 rounded-full blur-[120px] pointer-events-none -translate-x-1/2"></div>
        
        <div className="relative max-w-7xl mx-auto px-6 md:px-12 lg:px-20">
          <div className="grid lg:grid-cols-2 gap-16 lg:gap-20 items-center">
            <div className="animate-fade-in-up z-10">
              <h1 className="text-4xl md:text-5xl lg:text-[56px] font-bold text-white leading-[1.1] mb-6">
                Professional Social Media <span className="text-[#E53935]">Management</span>
              </h1>
              <p className="text-lg text-gray-300 leading-relaxed mb-10 max-w-lg">
                Let our expert team handle your social media presence while you focus on running your business. From content creation to community engagement, we've got you covered.
              </p>
              <div className="flex flex-wrap items-center gap-4">
                <a href="#platforms" className="px-7 py-3.5 bg-[#E53935] text-white text-sm font-semibold rounded-lg hover:bg-brand-red-dark transition-all duration-300">Get Started Today</a>
                <a href="#work" className="px-7 py-3.5 bg-[#252b3b] text-white text-sm font-semibold rounded-lg border border-white/10 hover:bg-[#2c3347] transition-all duration-300">View Our Work</a>
              </div>
              <div className="flex items-center gap-5 mt-12">
                <div className="flex -space-x-3">
                  {[0,1,2,3].map(i=><div key={i} className="w-11 h-11 rounded-full bg-gradient-to-br from-[#c9ced6] to-[#9ba4b5] border-2 border-[#10141f] shadow-sm"/>)}
                </div>
                <div>
                  <p className="text-sm font-medium text-white mb-0.5">Managing 300+ brands</p>
                  <p className="text-xs text-gray-400">across multiple platforms</p>
                </div>
              </div>
            </div>
            <div className="animate-fade-in-up delay-200 relative z-10 lg:ml-auto w-full max-w-[500px]">
              <HeroForm />
            </div>
          </div>
        </div>
      </section>

      {/* 2. PLATFORMS GRID */}
      <section id="platforms" className="py-20 md:py-28 bg-white">
        <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-20">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-[#1a1f2c] mb-4">Platform Management Services</h2>
            <p className="text-lg text-gray-500">Expert management for every major social media platform</p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {smmPlatforms.map((p) => (
              <div key={p.title} className={`group relative rounded-[32px] overflow-hidden p-8 h-[380px] bg-gradient-to-br ${p.color} cursor-pointer transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl hover:shadow-black/10 flex flex-col justify-end`}>
                <div className="absolute top-8 left-8 w-14 h-14 bg-white/10 backdrop-blur-md border border-white/10 rounded-2xl flex items-center justify-center transition-all duration-300 group-hover:bg-white/20">
                  {platformIcons[p.icon]}
                </div>
                <div>
                  <h4 className="text-[22px] font-bold text-white mb-3">{p.title}</h4>
                  <p className="text-white/80 text-[15px] leading-relaxed">{p.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. STRATEGY FEATURES */}
      <section className="py-20 md:py-28 bg-[#fafafb]">
        <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-20">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-[#1a1f2c] mb-4">What's Included in Our <span className="text-[#E53935]">Management</span></h2>
            <p className="text-lg text-gray-500">Comprehensive social media management that covers every aspect</p>
          </div>
          <div className="grid md:grid-cols-2 gap-6">
            {smmStrategy.map((s) => (
              <div key={s.title} className="bg-white rounded-[20px] border border-gray-100 p-8 shadow-sm flex gap-6 hover:shadow-md transition-all duration-300 hover:-translate-y-1">
                <div className="shrink-0 w-[60px] h-[60px] bg-[#fff0f0] rounded-2xl flex items-center justify-center text-[#E53935]">
                  {strategyIcons[s.icon]}
                </div>
                <div>
                  <h4 className="text-lg font-bold text-[#1a1f2c] mb-2">{s.title}</h4>
                  <p className="text-gray-500 text-[15px] leading-relaxed">{s.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. STATS */}
      <section id="stats" className="py-20 md:py-28 bg-[#E53935]">
        <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-20">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Trusted Social Media Partners</h2>
            <p className="text-white/90 text-lg">Our numbers tell the story of success</p>
          </div>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
            {smmStats.map((s) => (
              <div key={s.label} className="bg-white rounded-[24px] p-8 text-center shadow-lg hover:-translate-y-1 transition-all duration-300">
                <div className="w-14 h-14 bg-[#fff0f0] rounded-2xl flex items-center justify-center mx-auto mb-6 text-[#E53935]">
                  {statIcons[s.icon]}
                </div>
                <p className="text-3xl md:text-[40px] font-bold text-[#1a1f2c] leading-none mb-2">{s.value}</p>
                <p className="text-[15px] font-semibold text-[#1a1f2c] mb-1">{s.label}</p>
                <p className="text-[13px] text-gray-500">{s.sublabel}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. FAQ */}
      <section className="py-20 md:py-28 bg-white">
        <div className="max-w-4xl mx-auto px-6 md:px-12 lg:px-20">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-[#1a1f2c] mb-4">Frequently Asked <span className="text-[#E53935]">Questions</span></h2>
            <p className="text-lg text-gray-500">Common questions about our social media management services</p>
          </div>
          <div className="space-y-4">
            {smmFaqs.map((faq, i) => <FaqItem key={i} q={faq.question} a={faq.answer}/>)}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default SocialMediaManagement;
