import { useState } from "react";
import { Link } from "react-router-dom";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { smmPlatforms, smmStrategy, smmStats, smmFaqs } from "../data/socialMedia";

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
  planning: <svg className="w-6 h-6 text-brand-red" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}><path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"/></svg>,
  content: <svg className="w-6 h-6 text-brand-red" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}><path strokeLinecap="round" strokeLinejoin="round" d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z"/></svg>,
  scheduling: <svg className="w-6 h-6 text-brand-red" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}><rect x="3" y="4" width="18" height="18" rx="2" ry="2"/><path d="M16 2v4M8 2v4M3 10h18"/></svg>,
  community: <svg className="w-6 h-6 text-brand-red" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}><path strokeLinecap="round" strokeLinejoin="round" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z"/></svg>,
  ads: <svg className="w-6 h-6 text-brand-red" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}><path strokeLinecap="round" strokeLinejoin="round" d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6"/></svg>,
  analytics: <svg className="w-6 h-6 text-brand-red" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}><path strokeLinecap="round" strokeLinejoin="round" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"/></svg>,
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
    <div className="bg-surface rounded-2xl border border-gray-100 overflow-hidden transition-all duration-300 hover:shadow-md">
      <button onClick={() => setOpen(!open)} className="w-full flex items-center justify-between px-6 py-5 text-left">
        <span className="text-base font-semibold text-brand-dark pr-4">{q}</span>
        <svg className={`w-5 h-5 text-brand-red shrink-0 transition-transform duration-300 ${open ? "rotate-180" : ""}`} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7"/></svg>
      </button>
      <div className={`overflow-hidden transition-all duration-300 ${open ? "max-h-60 pb-5" : "max-h-0"}`}>
        <p className="px-6 text-gray-500 leading-relaxed text-sm">{a}</p>
      </div>
    </div>
  );
};

/* ── Hero Form ── */
const HeroForm = () => {
  const [form, setForm] = useState({ name: "", email: "", phone: "", url: "", platform: "", goals: "" });
  const handleSubmit = (e) => { e.preventDefault(); alert("Thank you! We'll contact you within 24 hours."); setForm({ name: "", email: "", phone: "", url: "", platform: "", goals: "" }); };
  const inputCls = "w-full px-5 py-4 border border-gray-200 rounded-xl text-brand-dark placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-brand-red/20 focus:border-brand-red transition-all text-sm";
  return (
    <div className="bg-white rounded-2xl shadow-2xl shadow-black/10 p-8 md:p-10">
      <h3 className="text-2xl font-bold text-brand-dark mb-2">Start Growing Your Audience</h3>
      <p className="text-sm text-gray-500 mb-6">Get a free social media audit and custom strategy for your business</p>
      <form onSubmit={handleSubmit} className="space-y-4">
        <input type="text" placeholder="Full Name *" required value={form.name} onChange={e => setForm({...form, name: e.target.value})} className={inputCls}/>
        <input type="email" placeholder="Business Email *" required value={form.email} onChange={e => setForm({...form, email: e.target.value})} className={inputCls}/>
        <input type="tel" placeholder="Phone Number" value={form.phone} onChange={e => setForm({...form, phone: e.target.value})} className={inputCls}/>
        <input type="url" placeholder="Website or Social Media URL" value={form.url} onChange={e => setForm({...form, url: e.target.value})} className={inputCls}/>
        <select value={form.platform} onChange={e => setForm({...form, platform: e.target.value})} className={`${inputCls} ${!form.platform ? "text-gray-400" : ""}`}>
          <option value="">Primary Platform</option>
          <option>Facebook</option><option>Instagram</option><option>LinkedIn</option>
          <option>Twitter / X</option><option>YouTube</option><option>TikTok</option>
          <option>Multiple Platforms</option>
        </select>
        <textarea placeholder="Tell us about your goals" rows={3} value={form.goals} onChange={e => setForm({...form, goals: e.target.value})} className={`${inputCls} resize-none`}/>
        <button type="submit" className="w-full flex items-center justify-center gap-2 px-8 py-4 bg-brand-red text-white font-semibold rounded-xl hover:bg-brand-red-dark hover:scale-[1.01] hover:shadow-xl hover:shadow-red-500/25 transition-all duration-300">
          Get Free Audit
          <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8"/></svg>
        </button>
        <p className="text-center text-xs text-gray-400">Free consultation. No credit card required. Quick response guaranteed.</p>
      </form>
    </div>
  );
};

/* ══════════════ PAGE ══════════════ */
const SocialMediaMarketing = () => {
  return (
    <div className="min-h-screen">
      <Navbar />

      {/* 1. HERO */}
      <section className="relative pt-20">
        <div className="relative py-16 md:py-24 overflow-hidden">
          <img src="https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=1600&q=80&auto=format" alt="" className="absolute inset-0 w-full h-full object-cover"/>
          <div className="absolute inset-0 bg-brand-navy/90"/>
          <div className="absolute top-0 right-0 w-96 h-96 bg-brand-red/10 rounded-full blur-3xl pointer-events-none -translate-y-1/2 translate-x-1/3"/>
          <div className="relative max-w-7xl mx-auto px-6 md:px-12 lg:px-20">
            <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
              <div className="animate-fade-in-up">
                <div className="inline-flex items-center gap-2 px-4 py-2 bg-white/10 border border-white/20 rounded-full mb-8">
                  <span className="w-2 h-2 bg-brand-red rounded-full animate-pulse"/>
                  <span className="text-sm font-medium text-white">Social Media Marketing</span>
                </div>
                <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-white leading-tight mb-6">
                  Grow Your Brand with <span className="text-brand-red">Social Media Marketing</span>
                </h1>
                <p className="text-lg text-gray-300 leading-relaxed mb-10 max-w-xl">
                  Build a powerful social media presence that drives engagement, increases brand awareness, and converts followers into loyal customers across all major platforms.
                </p>
                <div className="flex flex-wrap gap-4">
                  <a href="#platforms" className="inline-flex items-center px-8 py-4 bg-brand-red text-white font-semibold rounded-xl hover:bg-brand-red-dark hover:scale-105 hover:shadow-xl hover:shadow-red-500/25 transition-all duration-300">Get Started Today</a>
                  <a href="#stats" className="inline-flex items-center px-8 py-4 border-2 border-white/30 text-white font-semibold rounded-xl hover:bg-white/10 hover:border-white/60 hover:scale-105 transition-all duration-300">View Case Studies</a>
                </div>
                <div className="flex items-center gap-4 mt-10">
                  <div className="flex -space-x-3">
                    {[0,1,2,3].map(i=><div key={i} className="w-10 h-10 rounded-full bg-gradient-to-br from-gray-300 to-gray-400 border-2 border-white shadow-sm"/>)}
                  </div>
                  <p className="text-sm text-gray-400"><span className="font-semibold text-white">500+</span> brands trust us with their social presence</p>
                </div>
              </div>
              <div className="animate-fade-in-up delay-200"><HeroForm /></div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. PLATFORMS GRID */}
      <section id="platforms" className="py-16 md:py-24 bg-surface">
        <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-20">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-extrabold text-brand-dark mb-4">Social Media Platforms We Master</h2>
            <p className="text-lg text-gray-500 max-w-2xl mx-auto">Comprehensive strategies tailored for each platform&apos;s unique audience and algorithm</p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {smmPlatforms.map((p) => (
              <div key={p.title} className="group relative rounded-2xl overflow-hidden h-[320px] cursor-pointer hover:-translate-y-2 hover:shadow-2xl hover:shadow-black/20 transition-all duration-300">
                <img src={p.image} alt={p.title} className="absolute inset-0 w-full h-full object-cover group-hover:scale-110 transition-transform duration-500 ease-out"/>
                <div className={`absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-black/20 group-hover:from-black/90 group-hover:via-black/50 transition-all duration-300`}/>
                <div className="absolute top-6 left-6 w-12 h-12 bg-white/15 backdrop-blur-sm rounded-xl flex items-center justify-center group-hover:scale-110 group-hover:bg-white/25 transition-all duration-300">
                  {platformIcons[p.icon]}
                </div>
                <div className="absolute bottom-0 left-0 right-0 p-6">
                  <h4 className="text-xl font-bold text-white mb-2">{p.title}</h4>
                  <p className="text-white/75 text-sm leading-relaxed">{p.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. STRATEGY FEATURES */}
      <section className="py-16 md:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-20">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-extrabold text-brand-dark mb-4">Our Social Media <span className="text-brand-red">Strategy</span></h2>
            <p className="text-lg text-gray-500 max-w-2xl mx-auto">A comprehensive approach to building and growing your social presence</p>
          </div>
          <div className="grid md:grid-cols-2 gap-6">
            {smmStrategy.map((s) => (
              <div key={s.title} className="group flex items-start gap-5 bg-white rounded-2xl border border-gray-100 p-6 hover:shadow-xl hover:shadow-black/5 hover:-translate-y-0.5 transition-all duration-300">
                <div className="shrink-0 w-14 h-14 bg-brand-red-light rounded-full flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                  {strategyIcons[s.icon]}
                </div>
                <div>
                  <h4 className="text-lg font-bold text-brand-dark mb-1">{s.title}</h4>
                  <p className="text-gray-500 text-sm leading-relaxed">{s.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. STATS */}
      <section id="stats" className="py-16 md:py-24 bg-brand-red relative overflow-hidden">
        <div className="absolute top-0 left-0 w-72 h-72 bg-white/5 rounded-full -translate-x-1/2 -translate-y-1/2"/>
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-white/5 rounded-full translate-x-1/3 translate-y-1/3"/>
        <div className="relative max-w-7xl mx-auto px-6 md:px-12 lg:px-20">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-extrabold text-white mb-2">Results That Speak for Themselves</h2>
            <p className="text-white/70">Real metrics from real campaigns</p>
          </div>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
            {smmStats.map((s) => (
              <div key={s.label} className="bg-white rounded-2xl p-6 text-center hover:-translate-y-1 hover:shadow-xl transition-all duration-300">
                <div className="w-12 h-12 bg-brand-red-light rounded-xl flex items-center justify-center mx-auto mb-4">{statIcons[s.icon]}</div>
                <p className="text-3xl md:text-4xl font-extrabold text-brand-dark">{s.value}</p>
                <p className="text-sm font-semibold text-brand-dark mt-1">{s.label}</p>
                <p className="text-xs text-gray-400 mt-1">{s.sublabel}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. FAQ */}
      <section className="py-16 md:py-24 bg-white">
        <div className="max-w-4xl mx-auto px-6 md:px-12 lg:px-20">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-extrabold text-brand-dark mb-4">Frequently Asked <span className="text-brand-red">Questions</span></h2>
            <p className="text-lg text-gray-500">Everything you need to know about our social media services</p>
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

export default SocialMediaMarketing;
