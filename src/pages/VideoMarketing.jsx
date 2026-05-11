import { useState } from "react";
import { Link } from "react-router-dom";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import {
  videoServices,
  videoCapabilities,
  videoStats,
  videoFaqs,
} from "../data/videoMarketing";

/* ── Stat Icons ── */
const statIcons = {
  projects: (
    <svg className="w-7 h-7 text-brand-red" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z" />
    </svg>
  ),
  loyalty: (
    <svg className="w-7 h-7 text-brand-red" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z" />
    </svg>
  ),
  feedback: (
    <svg className="w-7 h-7 text-brand-red" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z" />
    </svg>
  ),
};

/* ── Capability Icons ── */
const capIcons = {
  shield: (
    <svg className="w-7 h-7 text-brand-red" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
    </svg>
  ),
  gear: (
    <svg className="w-7 h-7 text-brand-red" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
    </svg>
  ),
};

/* ── FAQ Accordion ── */
const FaqItem = ({ q, a }) => {
  const [open, setOpen] = useState(false);
  return (
    <div className="bg-white rounded-2xl border border-gray-100 overflow-hidden transition-all duration-300 hover:shadow-md">
      <button onClick={() => setOpen(!open)} className="w-full flex items-center justify-between px-8 py-6 text-left">
        <span className="text-[15px] font-bold text-brand-dark pr-4">{q}</span>
        <svg className={`w-5 h-5 text-brand-red shrink-0 transition-transform duration-300 ${open ? "rotate-180" : ""}`} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
        </svg>
      </button>
      <div className={`overflow-hidden transition-all duration-300 ${open ? "max-h-80 pb-6" : "max-h-0"}`}>
        <p className="px-8 text-gray-500 leading-relaxed text-[15px]">{a}</p>
      </div>
    </div>
  );
};

/* ── Hero Form ── */
const HeroForm = () => {
  const [form, setForm] = useState({ name: "", email: "", phone: "", message: "" });
  const [charCount, setCharCount] = useState(0);
  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Thank you! We'll contact you within 24 hours.");
    setForm({ name: "", email: "", phone: "", message: "" });
    setCharCount(0);
  };
  const inputCls = "w-full px-5 py-3.5 border border-gray-200 rounded-xl text-brand-dark placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-brand-red/20 focus:border-brand-red transition-all text-[15px]";
  return (
    <div className="bg-white rounded-[24px] shadow-2xl shadow-black/10 p-8 md:p-10">
      <form onSubmit={handleSubmit} className="space-y-5">
        <div>
          <label className="block text-sm font-medium text-brand-dark mb-1.5">First Name <span className="text-brand-red">*</span></label>
          <input type="text" required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className={inputCls} />
        </div>
        <div>
          <label className="block text-sm font-medium text-brand-dark mb-1.5">Email Address <span className="text-brand-red">*</span></label>
          <input type="email" required value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} className={inputCls} />
        </div>
        <div>
          <label className="block text-sm font-medium text-brand-dark mb-1.5">Phone Number</label>
          <input type="tel" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} className={inputCls} />
        </div>
        <div>
          <div className="flex items-center justify-between mb-1.5">
            <label className="block text-sm font-medium text-brand-dark">Message</label>
            <span className="text-xs text-gray-400">{charCount} / 180</span>
          </div>
          <textarea rows={4} maxLength={180} value={form.message} onChange={(e) => { setForm({ ...form, message: e.target.value }); setCharCount(e.target.value.length); }} className={`${inputCls} resize-none`} />
        </div>
        <button type="submit" className="px-8 py-3.5 bg-brand-red text-white font-semibold rounded-xl hover:bg-brand-red-dark hover:scale-[1.01] hover:shadow-xl hover:shadow-red-500/25 transition-all duration-300 text-[15px]">
          Submit
        </button>
      </form>
    </div>
  );
};

/* ══════════════════════════════════════════ PAGE ══════════════════════════════════════════ */
const VideoMarketing = () => {
  return (
    <div className="min-h-screen">
      <Navbar />

      {/* ── 1. HERO ── */}
      <section className="relative pt-20">
        <div className="relative py-16 md:py-24 overflow-hidden">
          <img src="https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=1600&q=80&auto=format" alt="Video Marketing Service" className="absolute inset-0 w-full h-full object-cover" />
          <div className="absolute inset-0 bg-brand-navy/85" />
          <div className="absolute top-0 right-0 w-96 h-96 bg-brand-red/10 rounded-full blur-3xl pointer-events-none -translate-y-1/2 translate-x-1/3" />
          <div className="absolute bottom-0 left-0 w-72 h-72 bg-blue-500/5 rounded-full blur-3xl pointer-events-none translate-y-1/2 -translate-x-1/3" />

          <div className="relative max-w-7xl mx-auto px-6 md:px-12 lg:px-20">
            <div className="flex items-center gap-2 text-sm text-gray-300 mb-8">
              <span className="hover:text-white transition-colors">Video Marketing Service</span>
              <span className="text-gray-500">–</span>
              <span className="text-white">Our Services</span>
            </div>

            <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
              <div className="animate-fade-in-up">
                <h1 className="text-4xl md:text-5xl lg:text-[56px] font-extrabold text-white leading-[1.1] mb-4">
                  Video Marketing <span className="text-brand-red">Service</span>
                </h1>
                <h2 className="text-xl md:text-2xl font-bold text-white/90 mb-6">
                  Powerful Video Marketing That Drives Engagement & Conversions
                </h2>
                <p className="text-base text-gray-300 leading-relaxed mb-4 max-w-xl">
                  Our video marketing service offers a comprehensive solution to
                  enhance your brand&apos;s online presence. We create engaging and
                  high-quality videos tailored to your target audience, maximizing
                  reach and engagement across various platforms.
                </p>
                <p className="text-base text-gray-400 leading-relaxed mb-10 max-w-xl">
                  Our expert team ensures that your message is effectively
                  conveyed, driving more leads and conversions for your business.
                </p>

                <div className="flex flex-wrap items-center gap-4">
                  <a href="#contact-form" className="inline-flex items-center px-7 py-3.5 bg-white text-brand-dark text-[15px] font-semibold rounded-xl border-2 border-white hover:bg-transparent hover:text-white transition-all duration-300">
                    Schedule Meetings
                  </a>
                  <a href="#services" className="inline-flex items-center px-7 py-3.5 bg-transparent text-white text-[15px] font-semibold rounded-xl border-2 border-white/40 hover:bg-white/10 hover:border-white/70 transition-all duration-300">
                    Get Brochure Now!
                  </a>
                  <a href="https://wa.me/919999999999" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 px-7 py-3.5 bg-transparent text-white text-[15px] font-semibold rounded-xl border-2 border-white/40 hover:bg-white/10 hover:border-white/70 transition-all duration-300">
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>
                    Whatsapp
                  </a>
                </div>
                <div className="mt-4">
                  <a href="tel:+919999999999" className="inline-flex items-center px-7 py-3.5 bg-transparent text-white text-[15px] font-semibold rounded-xl border-2 border-white/40 hover:bg-white/10 hover:border-white/70 transition-all duration-300">
                    Connect on call
                  </a>
                </div>
              </div>

              <div className="animate-fade-in-up delay-200">
                <HeroForm />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── 2. INTRO / CTA SECTION ── */}
      <section className="py-20 md:py-28 bg-white">
        <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-20">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
            <div>
              <span className="inline-block text-brand-red text-sm font-bold tracking-wider uppercase mb-4">Video Marketing Service</span>
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-extrabold text-brand-dark leading-tight mb-6">
                Powerful Video Marketing That Drives Engagement & Conversions
              </h2>
              <p className="text-gray-500 text-lg leading-relaxed mb-4">
                Our video marketing service offers a comprehensive solution to
                enhance your brand&apos;s online presence. We create engaging and
                high-quality videos tailored to your target audience, maximizing
                reach and engagement across various platforms.
              </p>
              <p className="text-gray-500 text-lg leading-relaxed mb-8">
                Our expert team ensures that your message is effectively conveyed,
                driving more leads and conversions for your business.
              </p>
              <div className="flex flex-wrap gap-4">
                <a href="#services" className="inline-flex items-center gap-2 px-8 py-4 bg-brand-red text-white font-semibold rounded-xl hover:bg-brand-red-dark hover:scale-105 hover:shadow-xl hover:shadow-red-500/25 transition-all duration-300">
                  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M14.828 14.828a4 4 0 01-5.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                  Get Started
                </a>
                <a href="#" className="inline-flex items-center px-8 py-4 border-2 border-brand-red text-brand-red font-semibold rounded-xl hover:bg-red-50 hover:scale-105 transition-all duration-300">
                  Get Brochure Now!
                </a>
              </div>
            </div>

            {/* Right — Promotional Visual */}
            <div className="relative">
              <div className="bg-gradient-to-br from-rose-50 via-orange-50 to-purple-50 rounded-3xl p-8 shadow-lg shadow-black/5">
                <div className="bg-white rounded-2xl p-6 shadow-sm">
                  <div className="text-center mb-4">
                    <span className="inline-block bg-brand-red text-white text-xs font-bold px-3 py-1 rounded-full mb-3">Digital Marketing Services</span>
                    <p className="text-sm text-gray-500">Build Your Sales & brand quickly with <strong className="text-brand-dark">BUIMB</strong></p>
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    {[
                      { label: "Video Production", color: "from-red-100 to-rose-200" },
                      { label: "Brand Strategy", color: "from-blue-100 to-indigo-200" },
                      { label: "Social Ads", color: "from-amber-100 to-orange-200" },
                      { label: "Content Creation", color: "from-emerald-100 to-teal-200" },
                    ].map((item) => (
                      <div key={item.label} className={`bg-gradient-to-br ${item.color} rounded-xl p-4 text-center`}>
                        <p className="text-xs font-semibold text-brand-dark">{item.label}</p>
                      </div>
                    ))}
                  </div>
                  <div className="mt-4 flex items-center justify-between bg-brand-red/5 rounded-xl p-3">
                    <span className="text-xs font-medium text-brand-dark">Premium Package</span>
                    <span className="text-sm font-bold text-brand-red">Boost Your Brand</span>
                  </div>
                </div>
              </div>
              {/* Floating accent */}
              <div className="absolute -bottom-4 -right-4 w-24 h-24 bg-brand-red/10 rounded-full blur-2xl" />
            </div>
          </div>
        </div>
      </section>

      {/* ── 3. SERVICES GRID ── */}
      <section id="services" className="py-20 md:py-28 bg-surface">
        <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-20">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-start mb-16">
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-extrabold text-brand-dark leading-tight">
              We Develop Every Type of{" "}
              <span className="text-brand-red">Video Content</span>
            </h2>
            <p className="text-gray-500 text-lg leading-relaxed">
              Professional video marketing services to help your business attract
              more audience, increase brand awareness, and generate quality leads.
              From creative video production to strategic promotion, we create
              engaging videos that connect with your target customers and drive
              real results.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {videoServices.map((s) => (
              <div
                key={s.title}
                className="group relative rounded-2xl overflow-hidden h-[380px] cursor-pointer hover:-translate-y-2 hover:shadow-2xl hover:shadow-black/15 transition-all duration-500"
              >
                <img src={s.image} alt={s.title} className="absolute inset-0 w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 ease-out" />
                <div className={`absolute inset-0 bg-gradient-to-t ${s.color} group-hover:opacity-95 transition-opacity duration-300`} />
                <div className="absolute bottom-0 left-0 right-0 p-7">
                  <h4 className="text-[22px] font-bold text-white mb-3 leading-tight">{s.title}</h4>
                  <p className="text-white/80 text-[15px] leading-relaxed">{s.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── 4. CAPABILITIES (ICON LIST) ── */}
      <section className="py-20 md:py-28 bg-white">
        <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-20">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-extrabold text-brand-dark mb-4">
              App Development <span className="text-brand-red">Technologies</span>
            </h2>
            <p className="text-lg text-gray-500">Modern tools & frameworks we work with</p>
          </div>

          <div className="grid md:grid-cols-2 gap-x-16 gap-y-10 max-w-4xl mx-auto">
            {videoCapabilities.map((cap) => (
              <div key={cap.title} className="flex items-center gap-5 group">
                <div className="shrink-0 w-14 h-14 bg-brand-red-light rounded-full flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                  {capIcons[cap.icon]}
                </div>
                <h4 className="text-lg font-bold text-brand-red group-hover:translate-x-1 transition-transform duration-300">
                  {cap.title}
                </h4>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── 5. STATS BANNER ── */}
      <section className="py-16 md:py-20 bg-brand-red relative overflow-hidden">
        <div className="absolute top-0 left-0 w-72 h-72 bg-white/5 rounded-full -translate-x-1/2 -translate-y-1/2" />
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-white/5 rounded-full translate-x-1/3 translate-y-1/3" />
        <div className="relative max-w-7xl mx-auto px-6 md:px-12 lg:px-20">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {videoStats.map((s) => (
              <div key={s.label} className="bg-white rounded-2xl p-8 text-center hover:-translate-y-1 hover:shadow-xl transition-all duration-300">
                <div className="w-14 h-14 bg-brand-red-light rounded-2xl flex items-center justify-center mx-auto mb-5">
                  {statIcons[s.icon]}
                </div>
                <p className="text-3xl md:text-[40px] font-extrabold text-brand-dark leading-none mb-2">{s.value}</p>
                <p className="text-[15px] font-semibold text-brand-dark">{s.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── 6. FAQ ── */}
      <section className="py-20 md:py-28 bg-white">
        <div className="max-w-4xl mx-auto px-6 md:px-12 lg:px-20">
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 px-5 py-2 bg-surface border border-gray-200 rounded-full mb-6">
              <span className="text-brand-red text-sm">⚡</span>
              <span className="text-sm font-medium text-gray-600">Help</span>
            </div>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-extrabold text-brand-dark mb-4">
              <span className="text-brand-red">FAQS:</span> FIND YOUR SOLUTIONS
            </h2>
            <p className="text-base text-gray-500 max-w-2xl mx-auto leading-relaxed">
              Our video marketing solutions are built to solve real business
              challenges with scalable and audience-focused video content. From
              concept and production to distribution and analytics, we help you
              create videos that deliver performance, engagement, and long-term
              growth.
            </p>
          </div>
          <div className="space-y-4">
            {videoFaqs.map((faq, i) => (
              <FaqItem key={i} q={faq.question} a={faq.answer} />
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default VideoMarketing;
