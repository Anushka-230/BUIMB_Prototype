import { useState } from "react";
import { Link } from "react-router-dom";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { webDevServices, webDevTech, webDevStats, webDevCms, webDevFaqs, webDevHeroBg } from "../data/webDev";

/* ── Icon Maps ── */
const svcIcons = {
  globe: <svg className="w-6 h-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9"/></svg>,
  cart: <svg className="w-6 h-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 100 4 2 2 0 000-4z"/></svg>,
  layers: <svg className="w-6 h-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10"/></svg>,
  zap: <svg className="w-6 h-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M13 10V3L4 14h7v7l9-11h-7z"/></svg>,
  code: <svg className="w-6 h-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4"/></svg>,
  phone: <svg className="w-6 h-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z"/></svg>,
};

const svcFallbackGradients = ["from-blue-600 to-indigo-900","from-green-600 to-emerald-900","from-purple-600 to-violet-900","from-orange-500 to-red-800","from-pink-600 to-rose-900","from-cyan-600 to-blue-900"];

const techIcons = {
  frontend: <svg className="w-5 h-5 text-brand-red" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4"/></svg>,
  backend: <svg className="w-5 h-5 text-brand-red" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M4 7v10c0 2.21 3.582 4 8 4s8-1.79 8-4V7M4 7c0 2.21 3.582 4 8 4s8-1.79 8-4M4 7c0-2.21 3.582-4 8-4s8 1.79 8 4"/></svg>,
  cloud: <svg className="w-5 h-5 text-brand-red" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M3 15a4 4 0 004 4h9a5 5 0 10-.1-9.999 5.002 5.002 0 10-9.78 2.096A4.001 4.001 0 003 15z"/></svg>,
  cms: <svg className="w-5 h-5 text-brand-red" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10"/></svg>,
  security: <svg className="w-5 h-5 text-brand-red" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"/></svg>,
  testing: <svg className="w-5 h-5 text-brand-red" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"/></svg>,
};

const statIcons = {
  globe: <svg className="w-6 h-6 text-brand-red" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9"/></svg>,
  trend: <svg className="w-6 h-6 text-brand-red" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6"/></svg>,
  users: <svg className="w-6 h-6 text-brand-red" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z"/></svg>,
  heart: <svg className="w-6 h-6 text-brand-red" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"/></svg>,
};

const cmsIcons = {
  wp: <svg className="w-6 h-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"/></svg>,
  headless: <svg className="w-6 h-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z"/></svg>,
  custom: <svg className="w-6 h-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M4 5a1 1 0 011-1h14a1 1 0 011 1v2a1 1 0 01-1 1H5a1 1 0 01-1-1V5zM4 13a1 1 0 011-1h6a1 1 0 011 1v6a1 1 0 01-1 1H5a1 1 0 01-1-1v-6zM16 13a1 1 0 011-1h2a1 1 0 011 1v6a1 1 0 01-1 1h-2a1 1 0 01-1-1v-6z"/></svg>,
  static: <svg className="w-6 h-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M13 10V3L4 14h7v7l9-11h-7z"/></svg>,
};
const cmsGradients = ["from-indigo-600 to-blue-900","from-teal-600 to-cyan-900","from-green-600 to-emerald-900","from-orange-600 to-red-900"];

/* ── FAQ ── */
const FaqItem = ({ q, a }) => {
  const [open, setOpen] = useState(false);
  return (
    <div className="bg-surface rounded-2xl border border-gray-100 overflow-hidden transition-all duration-300 hover:shadow-md">
      <button onClick={() => setOpen(!open)} className="w-full flex items-center justify-between px-6 py-5 text-left">
        <span className="text-base font-semibold text-brand-dark pr-4">{q}</span>
        <svg className={`w-5 h-5 text-brand-red shrink-0 transition-transform duration-300 ${open?"rotate-180":""}`} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7"/></svg>
      </button>
      <div className={`overflow-hidden transition-all duration-300 ${open?"max-h-60 pb-5":"max-h-0"}`}>
        <p className="px-6 text-gray-500 leading-relaxed text-sm">{a}</p>
      </div>
    </div>
  );
};

/* ── Hero Form ── */
const HeroForm = () => {
  const [form, setForm] = useState({ name:"", email:"", phone:"", type:"", details:"" });
  const handleSubmit = (e) => { e.preventDefault(); alert("Thank you! We'll send a detailed proposal within 48 hours."); setForm({ name:"", email:"", phone:"", type:"", details:"" }); };
  const ic = "w-full px-5 py-4 border border-gray-200 rounded-xl text-brand-dark placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-brand-red/20 focus:border-brand-red transition-all text-sm";
  return (
    <div className="bg-white rounded-2xl shadow-2xl shadow-black/10 p-8 md:p-10">
      <h3 className="text-2xl font-bold text-brand-dark mb-2">Get a Free Quote</h3>
      <p className="text-sm text-gray-500 mb-6">Tell us about your project and receive a detailed proposal within 48 hours</p>
      <form onSubmit={handleSubmit} className="space-y-4">
        <input type="text" placeholder="Your Name *" required value={form.name} onChange={e=>setForm({...form,name:e.target.value})} className={ic}/>
        <input type="email" placeholder="Email Address *" required value={form.email} onChange={e=>setForm({...form,email:e.target.value})} className={ic}/>
        <input type="tel" placeholder="Phone Number" value={form.phone} onChange={e=>setForm({...form,phone:e.target.value})} className={ic}/>
        <select value={form.type} onChange={e=>setForm({...form,type:e.target.value})} className={`${ic} ${!form.type?"text-gray-400":""}`}>
          <option value="">Project Type</option>
          <option>Corporate Website</option><option>E-commerce Store</option><option>Web Application</option><option>Landing Page</option><option>Custom Development</option><option>Progressive Web App</option>
        </select>
        <textarea placeholder="Project Details" rows={3} value={form.details} onChange={e=>setForm({...form,details:e.target.value})} className={`${ic} resize-none`}/>
        <button type="submit" className="w-full flex items-center justify-center gap-2 px-8 py-4 bg-brand-red text-white font-semibold rounded-xl hover:bg-brand-red-dark hover:scale-[1.01] hover:shadow-xl hover:shadow-red-500/25 transition-all duration-300">
          Get Free Quote
          <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8"/></svg>
        </button>
        <p className="text-center text-xs text-gray-400">No commitment required. We respond within 24 hours.</p>
      </form>
    </div>
  );
};

/* ── Reusable Image Card ── */
const ImageCard = ({ title, description, image, icon, gradient, height = "h-[320px]" }) => (
  <div className={`group relative rounded-2xl overflow-hidden ${height} cursor-pointer hover:-translate-y-2 hover:shadow-2xl hover:shadow-black/20 transition-all duration-300 ${!image ? `bg-gradient-to-br ${gradient}` : ""}`}>
    {image && <img src={image} alt={title} loading="lazy" className="absolute inset-0 w-full h-full object-cover group-hover:scale-110 transition-transform duration-500 ease-out"/>}
    {image && <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-black/20 group-hover:from-black/90 group-hover:via-black/50 transition-all duration-300"/>}
    {!image && <div className="absolute inset-0"/>}
    <div className="absolute top-6 left-6 w-12 h-12 bg-white/15 backdrop-blur-sm rounded-xl flex items-center justify-center group-hover:scale-110 group-hover:bg-white/25 transition-all duration-300">{icon}</div>
    <div className="absolute bottom-0 left-0 right-0 p-6">
      <h4 className="text-xl font-bold text-white mb-2">{title}</h4>
      <p className="text-white/75 text-sm leading-relaxed">{description}</p>
    </div>
  </div>
);

/* ══════════ PAGE ══════════ */
const WebDevelopment = () => {
  return (
    <div className="min-h-screen">
      <Navbar/>

      {/* HERO */}
      <section className="relative pt-20">
        <div className="relative py-16 md:py-24 overflow-hidden">
          <img src={webDevHeroBg} alt="" className="absolute inset-0 w-full h-full object-cover"/>
          <div className="absolute inset-0 bg-brand-navy/90"/>
          <div className="absolute top-0 right-0 w-96 h-96 bg-brand-red/10 rounded-full blur-3xl pointer-events-none -translate-y-1/2 translate-x-1/3"/>
          <div className="absolute bottom-0 left-0 w-72 h-72 bg-blue-500/5 rounded-full blur-3xl pointer-events-none translate-y-1/2 -translate-x-1/3"/>
          <div className="relative max-w-7xl mx-auto px-6 md:px-12 lg:px-20">
            <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
              <div>
                <nav className="flex items-center gap-2 text-sm text-gray-400 mb-8">
                  <Link to="/services" className="hover:text-white transition-colors">Our Services</Link>
                  <span>›</span><span className="text-white font-medium">Web Development</span>
                </nav>
                <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-white leading-tight mb-6">
                  Build Powerful Websites That <span className="text-brand-red italic">Convert</span>
                </h1>
                <p className="text-lg text-gray-300 leading-relaxed mb-10 max-w-xl">
                  From stunning corporate websites to complex web applications, we create custom solutions that combine exceptional design with cutting-edge technology to drive your business forward.
                </p>
                <div className="flex flex-wrap gap-4 mb-10">
                  <a href="#contact" className="inline-flex items-center gap-2 px-8 py-4 bg-brand-red text-white font-semibold rounded-xl hover:bg-brand-red-dark hover:scale-105 hover:shadow-xl hover:shadow-red-500/25 transition-all duration-300">Start Your Project</a>
                  <a href="#services" className="inline-flex items-center px-8 py-4 border-2 border-white/30 text-white font-semibold rounded-xl hover:bg-white/10 hover:border-white/60 hover:scale-105 transition-all duration-300">View Portfolio</a>
                </div>
                <div className="flex items-center gap-3">
                  <div className="flex -space-x-2">{[...Array(4)].map((_,i)=><div key={i} className="w-9 h-9 rounded-full bg-gray-500 border-2 border-brand-navy"/>)}</div>
                  <div><p className="text-white text-sm font-semibold">2000+ websites delivered</p><p className="text-gray-400 text-xs">for businesses worldwide</p></div>
                </div>
              </div>
              <div><HeroForm/></div>
            </div>
          </div>
        </div>
      </section>

      {/* SERVICES GRID */}
      <section id="services" className="py-16 md:py-24 bg-surface">
        <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-20">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-extrabold text-brand-dark mb-4">Web Development Services</h2>
            <p className="text-lg text-gray-500 max-w-2xl mx-auto">Complete solutions for every web development need</p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {webDevServices.map((s,i) => (
              <ImageCard key={s.title} title={s.title} description={s.description} image={s.image} icon={svcIcons[s.icon]} gradient={svcFallbackGradients[i]}/>
            ))}
          </div>
        </div>
      </section>

      {/* TECHNOLOGIES */}
      <section className="py-16 md:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-20">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-extrabold text-brand-dark mb-4">Technologies We <span className="text-brand-red">Master</span></h2>
            <p className="text-lg text-gray-500 max-w-2xl mx-auto">We use cutting-edge technologies to build fast, secure, and scalable websites</p>
          </div>
          <div className="grid md:grid-cols-2 gap-6">
            {webDevTech.map((t) => (
              <div key={t.title} className="group flex items-start gap-5 bg-white rounded-2xl border border-gray-100 p-6 hover:shadow-xl hover:shadow-black/5 hover:-translate-y-0.5 transition-all duration-300">
                <div className="shrink-0 w-12 h-12 bg-brand-red-light rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300">{techIcons[t.icon]}</div>
                <div><h4 className="text-lg font-bold text-brand-dark mb-1">{t.title}</h4><p className="text-gray-500 text-sm leading-relaxed">{t.description}</p></div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* STATS */}
      <section className="py-16 md:py-24 bg-brand-red relative overflow-hidden">
        <div className="absolute top-0 left-0 w-72 h-72 bg-white/5 rounded-full -translate-x-1/2 -translate-y-1/2"/>
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-white/5 rounded-full translate-x-1/3 translate-y-1/3"/>
        <div className="relative max-w-7xl mx-auto px-6 md:px-12 lg:px-20">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-extrabold text-white mb-2 italic">Proven Track Record</h2>
            <p className="text-white/70">Numbers that demonstrate our commitment to excellence</p>
          </div>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
            {webDevStats.map((s) => (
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

      {/* CMS */}
      <section className="py-16 md:py-24 bg-surface">
        <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-20">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-extrabold text-brand-dark mb-4">Content Management Solutions</h2>
            <p className="text-lg text-gray-500 max-w-2xl mx-auto">Powerful CMS platforms that make content updates simple and efficient</p>
          </div>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
            {webDevCms.map((c,i) => (
              <div key={c.title} className="group relative rounded-2xl overflow-hidden h-[260px] cursor-pointer hover:-translate-y-2 hover:shadow-2xl hover:shadow-black/20 transition-all duration-300">
                {c.image && <img src={c.image} alt={c.title} loading="lazy" className="absolute inset-0 w-full h-full object-cover group-hover:scale-110 transition-transform duration-500 ease-out"/>}
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-black/20 group-hover:from-black/90 group-hover:via-black/50 transition-all duration-300"/>
                <div className="absolute top-5 left-5 w-11 h-11 bg-white/15 backdrop-blur-sm rounded-xl flex items-center justify-center group-hover:scale-110 group-hover:bg-white/25 transition-all duration-300">{cmsIcons[c.icon]}</div>
                <div className="absolute bottom-0 left-0 right-0 p-5">
                  <h4 className="text-lg font-bold text-white mb-2">{c.title}</h4>
                  <p className="text-white/75 text-xs leading-relaxed">{c.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-16 md:py-24 bg-white">
        <div className="max-w-4xl mx-auto px-6 md:px-12 lg:px-20">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-extrabold text-brand-dark mb-4">Frequently Asked <span className="text-brand-red">Questions</span></h2>
            <p className="text-lg text-gray-500">Everything you need to know about our web development services</p>
          </div>
          <div className="space-y-4">
            {webDevFaqs.map((f,i) => <FaqItem key={i} q={f.question} a={f.answer}/>)}
          </div>
        </div>
      </section>

      <Footer/>
    </div>
  );
};

export default WebDevelopment;
