import { useState } from "react";
import { Link } from "react-router-dom";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { ecommerceSolutions, ecommerceFeatures, ecommerceStats, ecommerceFaqs } from "../data/ecommerce";

/* ── SVG Icon Maps ── */
const solutionIcons = {
  amazon: <svg className="w-6 h-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}><path strokeLinecap="round" strokeLinejoin="round" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z"/></svg>,
  flipkart: <svg className="w-6 h-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}><path strokeLinecap="round" strokeLinejoin="round" d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4"/></svg>,
  myntra: <svg className="w-6 h-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}><path strokeLinecap="round" strokeLinejoin="round" d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6"/></svg>,
  website: <svg className="w-6 h-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}><path strokeLinecap="round" strokeLinejoin="round" d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4"/></svg>,
  mobile: <svg className="w-6 h-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}><rect x="5" y="2" width="14" height="20" rx="2" ry="2"/><path strokeLinecap="round" strokeLinejoin="round" d="M12 18h.01"/></svg>,
  payment: <svg className="w-6 h-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}><rect x="3" y="5" width="18" height="14" rx="2" ry="2"/><path strokeLinecap="round" strokeLinejoin="round" d="M3 10h18M7 15h.01M11 15h2"/></svg>,
  affiliate: <svg className="w-6 h-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}><path strokeLinecap="round" strokeLinejoin="round" d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z"/></svg>,
  flipkartAds: <svg className="w-6 h-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}><path strokeLinecap="round" strokeLinejoin="round" d="M11 5.882V19.24a1.76 1.76 0 01-3.417.592l-2.147-6.15M18 13a3 3 0 100-6M5.436 13.683A4.001 4.001 0 017 6h1.832c4.1 0 7.625-1.234 9.168-3v14c-1.543-1.766-5.067-3-9.168-3H7a3.988 3.988 0 01-1.564-.317z"/></svg>,
  amazonAds: <svg className="w-6 h-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}><path strokeLinecap="round" strokeLinejoin="round" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"/></svg>,
  inventory: <svg className="w-6 h-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}><path strokeLinecap="round" strokeLinejoin="round" d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4"/></svg>,
  catalog: <svg className="w-6 h-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}><path strokeLinecap="round" strokeLinejoin="round" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"/></svg>,
  crm: <svg className="w-6 h-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}><path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0zM10 7v3m0 0v3m0-3h3m-3 0H7"/></svg>,
  ux: <svg className="w-6 h-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}><path strokeLinecap="round" strokeLinejoin="round" d="M7 21a4 4 0 01-4-4V5a2 2 0 012-2h4a2 2 0 012 2v12a4 4 0 01-4 4zm0 0h12a2 2 0 002-2v-4a2 2 0 00-2-2h-2.343M11 7.343l1.657-1.657a2 2 0 012.828 0l2.829 2.829a2 2 0 010 2.828l-8.486 8.485M7 17h.01"/></svg>,
  shopify: <svg className="w-6 h-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}><path strokeLinecap="round" strokeLinejoin="round" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6"/></svg>,
};

const featureIcons = {
  fast: <svg className="w-6 h-6 text-[#E53935]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}><path strokeLinecap="round" strokeLinejoin="round" d="M13 10V3L4 14h7v7l9-11h-7z"/></svg>,
  secure: <svg className="w-6 h-6 text-[#E53935]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}><path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"/></svg>,
  growth: <svg className="w-6 h-6 text-[#E53935]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}><path strokeLinecap="round" strokeLinejoin="round" d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6"/></svg>,
  support: <svg className="w-6 h-6 text-[#E53935]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}><path strokeLinecap="round" strokeLinejoin="round" d="M18.364 5.636a9 9 0 010 12.728M5.636 5.636a9 9 0 000 12.728M15.536 8.464a5 5 0 010 7.072M8.464 8.464a5 5 0 000 7.072M12 10a2 2 0 110 4 2 2 0 010-4z"/></svg>,
  integration: <svg className="w-6 h-6 text-[#E53935]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}><path strokeLinecap="round" strokeLinejoin="round" d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4"/></svg>,
  workflow: <svg className="w-6 h-6 text-[#E53935]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}><path strokeLinecap="round" strokeLinejoin="round" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"/></svg>,
};

const statIcons = {
  store: <svg className="w-6 h-6 text-[#E53935]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6"/></svg>,
  dollar: <svg className="w-6 h-6 text-[#E53935]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z"/></svg>,
  growth: <svg className="w-6 h-6 text-[#E53935]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6"/></svg>,
  badge: <svg className="w-6 h-6 text-[#E53935]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z"/></svg>,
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
  const [form, setForm] = useState({ name: "", email: "", phone: "", url: "", service: "", goals: "" });
  const handleSubmit = (e) => { e.preventDefault(); alert("Thank you! We'll contact you within 24 hours."); setForm({ name: "", email: "", phone: "", url: "", service: "", goals: "" }); };
  const inputCls = "w-full px-5 py-4 border border-gray-200 rounded-xl text-gray-800 placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-[#E53935]/20 focus:border-[#E53935] transition-all text-[15px]";
  return (
    <div className="bg-white rounded-[24px] shadow-2xl p-8 md:p-10">
      <h3 className="text-2xl font-bold text-[#1a1f2c] mb-2">Free E-Commerce Consultation</h3>
      <p className="text-[15px] text-gray-500 mb-8">Get expert advice on growing your online store</p>
      <form onSubmit={handleSubmit} className="space-y-4">
        <input type="text" placeholder="Your Name *" required value={form.name} onChange={e => setForm({...form, name: e.target.value})} className={inputCls}/>
        <input type="email" placeholder="Business Email *" required value={form.email} onChange={e => setForm({...form, email: e.target.value})} className={inputCls}/>
        <input type="tel" placeholder="Phone Number" value={form.phone} onChange={e => setForm({...form, phone: e.target.value})} className={inputCls}/>
        <input type="url" placeholder="Current Store URL (if any)" value={form.url} onChange={e => setForm({...form, url: e.target.value})} className={inputCls}/>
        <select value={form.service} onChange={e => setForm({...form, service: e.target.value})} className={`${inputCls} ${!form.service ? "text-gray-400" : ""}`}>
          <option value="">Select Service</option>
          <option>Amazon Management</option><option>Flipkart Management</option>
          <option>Custom Website</option><option>Shopify Setup</option>
          <option>E-Commerce Marketing</option><option>Other</option>
        </select>
        <textarea placeholder="Tell us about your business goals" rows={3} value={form.goals} onChange={e => setForm({...form, goals: e.target.value})} className={`${inputCls} resize-none`}/>
        <button type="submit" className="w-full flex items-center justify-center gap-2 px-8 py-4 bg-[#E53935] text-white font-semibold rounded-xl hover:bg-[#d32f2f] transition-all duration-300 mt-2">
          Get Free Consultation
          <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8"/></svg>
        </button>
        <p className="text-center text-[13px] text-gray-500 mt-4">Free consultation. No obligation. Expert advice within 24 hours.</p>
      </form>
    </div>
  );
};

/* ══════════════ PAGE ══════════════ */
const EcommerceServices = () => {
  return (
    <div className="min-h-screen">
      <Navbar />

      {/* 1. HERO */}
      <section className="relative pt-24 pb-20 lg:pt-32 lg:pb-24 bg-[#10141f] overflow-hidden">
        {/* Subtle dot pattern & glow */}
        <div className="absolute inset-0 bg-[radial-gradient(#252b3b_1px,transparent_1px)] [background-size:24px_24px] opacity-40"></div>
        <div className="absolute top-1/4 left-0 w-[800px] h-[800px] bg-[#E53935]/10 rounded-full blur-[150px] pointer-events-none -translate-x-1/2"></div>
        <div className="absolute bottom-0 right-0 w-[600px] h-[600px] bg-[#E53935]/10 rounded-full blur-[120px] pointer-events-none translate-x-1/3 translate-y-1/3"></div>
        
        <div className="relative max-w-7xl mx-auto px-6 md:px-12 lg:px-20">
          <div className="grid lg:grid-cols-2 gap-16 lg:gap-20 items-center">
            <div className="animate-fade-in-up z-10">
              <h1 className="text-5xl md:text-6xl lg:text-[64px] font-bold text-white leading-[1.1] mb-6">
                Scale Your <span className="text-[#E53935]">E-Commerce</span> Business
              </h1>
              <p className="text-lg text-gray-300 leading-relaxed mb-10 max-w-lg">
                From seller management to complete store development, we provide end-to-end e-commerce solutions that drive sales, streamline operations, and maximize your online revenue.
              </p>
              <div className="flex flex-wrap items-center gap-4">
                <a href="#solutions" className="px-8 py-3.5 bg-[#E53935] text-white text-[15px] font-semibold rounded-lg hover:bg-[#d32f2f] transition-all duration-300">Get Started Now</a>
                <a href="#work" className="px-8 py-3.5 bg-[#252b3b] text-white text-[15px] font-semibold rounded-lg border border-white/10 hover:bg-[#2c3347] transition-all duration-300">View Our Portfolio</a>
              </div>
              <div className="flex items-center gap-5 mt-12">
                <div className="flex -space-x-3">
                  {[0,1,2,3].map(i=><div key={i} className="w-12 h-12 rounded-full bg-gradient-to-br from-[#c9ced6] to-[#9ba4b5] border-2 border-[#10141f] shadow-sm"/>)}
                </div>
                <div>
                  <p className="text-sm font-medium text-white mb-0.5">500+ stores launched</p>
                  <p className="text-xs text-gray-400">generating $50M+ in revenue</p>
                </div>
              </div>
            </div>
            <div className="animate-fade-in-up delay-200 relative z-10 lg:ml-auto w-full max-w-[500px]">
              <HeroForm />
            </div>
          </div>
        </div>
      </section>

      {/* 2. SOLUTIONS GRID */}
      <section id="solutions" className="py-20 md:py-28 bg-white">
        <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-20">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-[#1a1f2c] mb-4">Complete E-Commerce Solutions</h2>
            <p className="text-lg text-gray-500">Everything you need to launch, manage, and scale your online business</p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {ecommerceSolutions.map((s) => (
              <div key={s.title} className={`group relative rounded-[32px] overflow-hidden p-8 h-[380px] bg-gradient-to-br ${s.color} cursor-pointer transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl hover:shadow-black/10 flex flex-col justify-end`}>
                <div className="absolute top-8 left-8 w-14 h-14 bg-white/10 backdrop-blur-md border border-white/10 rounded-2xl flex items-center justify-center transition-all duration-300 group-hover:bg-white/20">
                  {solutionIcons[s.icon]}
                </div>
                <div>
                  <h4 className="text-[22px] font-bold text-white mb-3">{s.title}</h4>
                  <p className="text-white/80 text-[15px] leading-relaxed">{s.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. FEATURES */}
      <section className="py-20 md:py-28 bg-[#fafafb]">
        <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-20">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-[#1a1f2c] mb-4">Why Choose <span className="text-[#E53935]">Our Services</span></h2>
            <p className="text-lg text-gray-500">Built on expertise, powered by technology</p>
          </div>
          <div className="grid md:grid-cols-2 gap-6">
            {ecommerceFeatures.map((f) => (
              <div key={f.title} className="bg-white rounded-[20px] border border-gray-100 p-8 shadow-sm flex gap-6 hover:shadow-md transition-all duration-300 hover:-translate-y-1">
                <div className="shrink-0 w-[60px] h-[60px] bg-[#fff0f0] rounded-2xl flex items-center justify-center text-[#E53935]">
                  {featureIcons[f.icon]}
                </div>
                <div>
                  <h4 className="text-lg font-bold text-[#1a1f2c] mb-2">{f.title}</h4>
                  <p className="text-gray-500 text-[15px] leading-relaxed">{f.description}</p>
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
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-4">Proven E-Commerce Success</h2>
            <p className="text-white/90 text-lg">Numbers that demonstrate our impact</p>
          </div>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
            {ecommerceStats.map((s) => (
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
            <p className="text-lg text-gray-500">Common questions about our e-commerce services</p>
          </div>
          <div className="space-y-4">
            {ecommerceFaqs.map((faq, i) => <FaqItem key={i} q={faq.question} a={faq.answer}/>)}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default EcommerceServices;
