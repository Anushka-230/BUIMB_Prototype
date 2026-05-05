import { useState } from "react";
import { Link } from "react-router-dom";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import {
  appTypes,
  techCapabilities,
  appDevStats,
  appDevFaqs,
  appDevServices,
} from "../data/appDev";

/* ── icon maps ── */
const svcIcons = {
  mobile: (<svg className="w-6 h-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z"/></svg>),
  web: (<svg className="w-6 h-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9"/></svg>),
  enterprise: (<svg className="w-6 h-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"/></svg>),
  ecommerce: (<svg className="w-6 h-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 100 4 2 2 0 000-4z"/></svg>),
  saas: (<svg className="w-6 h-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M3 15a4 4 0 004 4h9a5 5 0 10-.1-9.999 5.002 5.002 0 10-9.78 2.096A4.001 4.001 0 003 15z"/></svg>),
  custom: (<svg className="w-6 h-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4"/></svg>),
};

const techIcons = {
  mobile: (<svg className="w-6 h-6 text-brand-red" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z"/></svg>),
  frontend: (<svg className="w-6 h-6 text-brand-red" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4"/></svg>),
  backend: (<svg className="w-6 h-6 text-brand-red" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M4 7v10c0 2.21 3.582 4 8 4s8-1.79 8-4V7M4 7c0 2.21 3.582 4 8 4s8-1.79 8-4M4 7c0-2.21 3.582-4 8-4s8 1.79 8 4"/></svg>),
  cloud: (<svg className="w-6 h-6 text-brand-red" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M3 15a4 4 0 004 4h9a5 5 0 10-.1-9.999 5.002 5.002 0 10-9.78 2.096A4.001 4.001 0 003 15z"/></svg>),
  ai: (<svg className="w-6 h-6 text-brand-red" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"/></svg>),
  security: (<svg className="w-6 h-6 text-brand-red" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"/></svg>),
};

const statIcons = {
  code: (<svg className="w-6 h-6 text-brand-red" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4"/></svg>),
  users: (<svg className="w-6 h-6 text-brand-red" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z"/></svg>),
  star: (<svg className="w-6 h-6 text-brand-red" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z"/></svg>),
  support: (<svg className="w-6 h-6 text-brand-red" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M13 10V3L4 14h7v7l9-11h-7z"/></svg>),
};

/* ── FAQ Accordion Item ── */
const FaqItem = ({ q, a }) => {
  const [open, setOpen] = useState(false);
  return (
    <div className="bg-surface rounded-2xl border border-gray-100 overflow-hidden transition-all duration-300 hover:shadow-md">
      <button onClick={() => setOpen(!open)} className="w-full flex items-center justify-between px-6 py-5 text-left">
        <span className="text-base font-semibold text-brand-dark pr-4">{q}</span>
        <svg className={`w-5 h-5 text-brand-red shrink-0 transition-transform duration-300 ${open ? "rotate-180" : ""}`} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7"/>
        </svg>
      </button>
      <div className={`overflow-hidden transition-all duration-300 ${open ? "max-h-60 pb-5" : "max-h-0"}`}>
        <p className="px-6 text-gray-500 leading-relaxed text-sm">{a}</p>
      </div>
    </div>
  );
};

/* ── Hero Contact Form ── */
const HeroForm = () => {
  const [form, setForm] = useState({ name: "", email: "", phone: "", appType: "", details: "" });
  const handleSubmit = (e) => { e.preventDefault(); alert("Thank you! We'll contact you within 24 hours."); setForm({ name: "", email: "", phone: "", appType: "", details: "" }); };
  const inputCls = "w-full px-5 py-4 border border-gray-200 rounded-xl text-brand-dark placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-brand-red/20 focus:border-brand-red transition-all text-sm";
  return (
    <div className="bg-white rounded-2xl shadow-2xl shadow-black/10 p-8 md:p-10">
      <h3 className="text-2xl font-bold text-brand-dark mb-2">Get a Free Consultation</h3>
      <p className="text-sm text-gray-500 mb-6">Tell us about your project and we&apos;ll get back to you within 24 hours</p>
      <form onSubmit={handleSubmit} className="space-y-4">
        <input type="text" placeholder="Full Name *" required value={form.name} onChange={e => setForm({...form, name: e.target.value})} className={inputCls}/>
        <input type="email" placeholder="Email Address *" required value={form.email} onChange={e => setForm({...form, email: e.target.value})} className={inputCls}/>
        <input type="tel" placeholder="Phone Number" value={form.phone} onChange={e => setForm({...form, phone: e.target.value})} className={inputCls}/>
        <select value={form.appType} onChange={e => setForm({...form, appType: e.target.value})} className={`${inputCls} ${!form.appType ? "text-gray-400" : ""}`}>
          <option value="">Select App Type</option>
          <option>Mobile App</option>
          <option>Web Application</option>
          <option>Enterprise Solution</option>
          <option>E-commerce Platform</option>
          <option>SaaS Product</option>
          <option>Custom Software</option>
        </select>
        <textarea placeholder="Project Details" rows={3} value={form.details} onChange={e => setForm({...form, details: e.target.value})} className={`${inputCls} resize-none`}/>
        <button type="submit" className="w-full flex items-center justify-center gap-2 px-8 py-4 bg-brand-red text-white font-semibold rounded-xl hover:bg-brand-red-dark hover:scale-[1.01] hover:shadow-xl hover:shadow-red-500/25 transition-all duration-300">
          Submit Request
          <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8"/></svg>
        </button>
        <p className="text-center text-xs text-gray-400">We respect your privacy. Your information will never be shared.</p>
      </form>
    </div>
  );
};

/* ══════════════════════════════════════════ PAGE ══════════════════════════════════════════ */
const AppDevelopment = () => {
  return (
    <div className="min-h-screen">
      <Navbar />

      {/* ── 1. HERO ── */}
      <section className="relative pt-20">
        <div className="relative py-16 md:py-24 overflow-hidden">
          <img src="https://images.unsplash.com/photo-1573164713714-d95e436ab8d6?w=1600&q=80&auto=format" alt="" className="absolute inset-0 w-full h-full object-cover"/>
          <div className="absolute inset-0 bg-brand-navy/90"/>
          <div className="absolute top-0 right-0 w-96 h-96 bg-brand-red/10 rounded-full blur-3xl pointer-events-none -translate-y-1/2 translate-x-1/3"/>
          <div className="absolute bottom-0 left-0 w-72 h-72 bg-blue-500/5 rounded-full blur-3xl pointer-events-none translate-y-1/2 -translate-x-1/3"/>
          <div className="relative max-w-7xl mx-auto px-6 md:px-12 lg:px-20">
            <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
              {/* Left */}
              <div className="animate-fade-in-up">
                <div className="inline-flex items-center gap-2 px-4 py-2 bg-white/10 border border-white/20 rounded-full mb-8">
                  <span className="w-2 h-2 bg-brand-red rounded-full animate-pulse"/>
                  <span className="text-sm font-medium text-white">Custom Application Development</span>
                </div>
                <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-white leading-tight mb-6">
                  Build Powerful Applications That <span className="text-brand-red">Drive Results</span>
                </h1>
                <p className="text-lg text-gray-300 leading-relaxed mb-10 max-w-xl">
                  From mobile apps to enterprise solutions, we create custom applications that solve real business problems and deliver exceptional user experiences.
                </p>
                <div className="flex flex-wrap gap-4">
                  <a href="#contact-form" className="inline-flex items-center px-8 py-4 bg-brand-red text-white font-semibold rounded-xl hover:bg-brand-red-dark hover:scale-105 hover:shadow-xl hover:shadow-red-500/25 transition-all duration-300">View Our Portfolio</a>
                  <a href="#app-types" className="inline-flex items-center px-8 py-4 border-2 border-white/30 text-white font-semibold rounded-xl hover:bg-white/10 hover:border-white/60 hover:scale-105 transition-all duration-300">Learn More</a>
                </div>
              </div>
              {/* Right — Form */}
              <div className="animate-fade-in-up delay-200">
                <HeroForm />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── 2. INTRO ── */}
      <section className="py-16 md:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-20">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-start">
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-extrabold text-brand-dark leading-tight">
              We Develop Every Type of <span className="text-brand-red">Application</span>
            </h2>
            <div className="space-y-6">
              <p className="text-gray-500 text-lg leading-relaxed">
                Whether you need a mobile app, web platform, or enterprise software solution, our experienced team delivers scalable, secure, and user-friendly applications tailored to your specific business needs.
              </p>
              <p className="text-gray-500 text-lg leading-relaxed">
                We combine cutting-edge technologies with proven development methodologies to create applications that not only meet your requirements but exceed your expectations.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ── 3. APP SERVICES GRID ── */}
      <section className="py-16 md:py-24 bg-surface">
        <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-20">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-extrabold text-brand-dark mb-4">Application Development Services</h2>
            <p className="text-lg text-gray-500 max-w-2xl mx-auto">Comprehensive solutions for every platform and technology</p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {appDevServices.map((s) => (
              <div key={s.title} className="group relative rounded-2xl overflow-hidden h-[320px] cursor-pointer hover:-translate-y-2 hover:shadow-2xl hover:shadow-black/20 transition-all duration-300">
                {/* Background Image */}
                <img src={s.image} alt={s.title} className="absolute inset-0 w-full h-full object-cover group-hover:scale-110 transition-transform duration-500 ease-out"/>
                {/* Dark Gradient Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-black/20 group-hover:from-black/90 group-hover:via-black/50 transition-all duration-300"/>
                {/* Icon */}
                <div className="absolute top-6 left-6 w-12 h-12 bg-white/15 backdrop-blur-sm rounded-xl flex items-center justify-center group-hover:scale-110 group-hover:bg-white/25 transition-all duration-300">
                  {svcIcons[s.icon]}
                </div>
                {/* Text Content */}
                <div className="absolute bottom-0 left-0 right-0 p-6">
                  <h4 className="text-xl font-bold text-white mb-2">{s.title}</h4>
                  <p className="text-white/75 text-sm leading-relaxed">{s.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── 4. APP TYPES (IMAGE CARDS) ── */}
      <section id="app-types" className="py-16 md:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-20">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-extrabold text-brand-dark mb-4">Apps We <span className="text-brand-red">Build</span></h2>
            <p className="text-lg text-gray-500 max-w-2xl mx-auto">From social platforms to fintech — we bring every app idea to life</p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {appTypes.map((app) => (
              <div key={app.title} className="group relative rounded-2xl overflow-hidden h-[320px] cursor-pointer hover:-translate-y-1 hover:shadow-2xl hover:shadow-black/15 transition-all duration-300">
                <img src={app.image} alt={app.title} className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"/>
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent"/>
                <div className="absolute bottom-0 left-0 right-0 p-6">
                  <h4 className="text-xl font-bold text-white mb-2">{app.title}</h4>
                  <p className="text-white/70 text-sm leading-relaxed">{app.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── 5. TECHNOLOGIES ── */}
      <section className="py-16 md:py-24 bg-surface">
        <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-20">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-extrabold text-brand-dark mb-4">Technologies We <span className="text-brand-red">Master</span></h2>
            <p className="text-lg text-gray-500 max-w-2xl mx-auto">We leverage the latest technologies to build future-proof applications</p>
          </div>
          <div className="grid md:grid-cols-2 gap-6">
            {techCapabilities.map((t) => (
              <div key={t.title} className="group flex items-start gap-5 bg-white rounded-2xl border border-gray-100 p-6 hover:shadow-xl hover:shadow-black/5 hover:-translate-y-0.5 transition-all duration-300">
                <div className="shrink-0 w-14 h-14 bg-brand-red-light rounded-full flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                  {techIcons[t.icon]}
                </div>
                <div>
                  <h4 className="text-lg font-bold text-brand-dark mb-1">{t.title}</h4>
                  <p className="text-gray-500 text-sm leading-relaxed">{t.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── 6. STATS ── */}
      <section className="py-16 md:py-24 bg-brand-red relative overflow-hidden">
        <div className="absolute top-0 left-0 w-72 h-72 bg-white/5 rounded-full -translate-x-1/2 -translate-y-1/2"/>
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-white/5 rounded-full translate-x-1/3 translate-y-1/3"/>
        <div className="relative max-w-7xl mx-auto px-6 md:px-12 lg:px-20">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-extrabold text-white mb-2">Our Track Record</h2>
            <p className="text-white/70">Numbers that demonstrate our commitment to excellence</p>
          </div>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
            {appDevStats.map((s) => (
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

      {/* ── 7. SECOND CTA ── */}
      <section className="py-16 md:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-20">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-extrabold text-brand-dark leading-tight mb-6">
                Ready to Bring Your <span className="text-brand-red">App</span> Idea to Life?
              </h2>
              <p className="text-gray-500 text-lg leading-relaxed mb-8">
                Partner with a team that understands both technology and business. We&apos;ll guide you through every step of the development process, from concept to launch and beyond.
              </p>
              <ul className="space-y-4 mb-10">
                {["Scalable architecture that grows with your business","Cross-platform compatibility for maximum reach","Robust security measures and data protection","Seamless third-party integrations","Ongoing maintenance and support"].map((item,i)=>(
                  <li key={i} className="flex items-center gap-3">
                    <svg className="w-5 h-5 text-brand-red shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}><path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"/></svg>
                    <span className="text-gray-600">{item}</span>
                  </li>
                ))}
              </ul>
              <div className="flex flex-wrap gap-4">
                <Link to="/#contact" className="inline-flex items-center gap-2 px-8 py-4 bg-brand-red text-white font-semibold rounded-xl hover:bg-brand-red-dark hover:scale-105 hover:shadow-xl hover:shadow-red-500/25 transition-all duration-300">
                  Start Your Project
                  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3"/></svg>
                </Link>
                <Link to="/#case-studies" className="inline-flex items-center px-8 py-4 border-2 border-brand-red text-brand-red font-semibold rounded-xl hover:bg-red-50 hover:scale-105 transition-all duration-300">View Case Studies</Link>
              </div>
            </div>
            {/* Right — App Preview Mockup */}
            <div className="relative">
              <div className="bg-gradient-to-br from-rose-50 via-orange-50 to-purple-50 rounded-3xl p-10 shadow-lg shadow-black/5">
                <div className="bg-white rounded-2xl p-6 shadow-sm">
                  <p className="text-sm font-semibold text-brand-dark mb-4">App Interface Preview</p>
                  <div className="grid grid-cols-3 gap-3">
                    {[...Array(6)].map((_,i)=>(
                      <div key={i} className="aspect-square bg-gradient-to-br from-red-50 to-rose-100 rounded-xl"/>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── 8. FAQ ── */}
      <section className="py-16 md:py-24 bg-surface">
        <div className="max-w-4xl mx-auto px-6 md:px-12 lg:px-20">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-extrabold text-brand-dark mb-4">Frequently Asked <span className="text-brand-red">Questions</span></h2>
            <p className="text-lg text-gray-500">Everything you need to know about our application development services</p>
          </div>
          <div className="space-y-4">
            {appDevFaqs.map((faq, i) => (
              <FaqItem key={i} q={faq.question} a={faq.answer}/>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default AppDevelopment;
