import { useState } from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { packages2999, whyChooseUs, trustPoints } from "../data/pricing2999";

/* ── Package Icons ── */
const packageIcons = {
  website: (
    <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
    </svg>
  ),
  ads: (
    <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M15 15l-2 5L9 9l11 4-5 2zm0 0l5 5M7.188 2.239l.777 2.897M5.136 7.965l-2.898-.777M13.95 4.05l-2.122 2.122m-5.657 5.656l-2.12 2.122" />
    </svg>
  ),
  social: (
    <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M7 8h10M7 12h4m1 8l-4-4H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-3l-4 4z" />
    </svg>
  ),
  design: (
    <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
    </svg>
  ),
};

/* ── Why Choose Icons ── */
const whyIcons = {
  expertise: (
    <svg className="w-8 h-8 text-brand-red" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
    </svg>
  ),
  data: (
    <svg className="w-8 h-8 text-brand-red" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M4 7v10c0 2.21 3.582 4 8 4s8-1.79 8-4V7M4 7c0 2.21 3.582 4 8 4s8-1.79 8-4M4 7c0-2.21 3.582-4 8-4s8 1.79 8 4m0 5c0 2.21-3.582 4-8 4s-8-1.79-8-4" />
    </svg>
  ),
  transparent: (
    <svg className="w-8 h-8 text-brand-red" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4" />
    </svg>
  ),
  costEffective: (
    <svg className="w-8 h-8 text-brand-red" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" />
    </svg>
  ),
};

/* ── Contact Form ── */
const PackageForm = () => {
  const [form, setForm] = useState({ name: "", email: "", phone: "", message: "" });
  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Thank you! Our team will connect with you within 24 hours to get you started.");
    setForm({ name: "", email: "", phone: "", message: "" });
  };
  const inputCls = "w-full px-5 py-3.5 border border-gray-200 rounded-xl text-brand-dark placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-brand-red/20 focus:border-brand-red transition-all text-[15px]";
  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <div className="grid md:grid-cols-2 gap-5">
        <div>
          <label className="block text-sm font-medium text-brand-dark mb-1.5">Full Name <span className="text-brand-red">*</span></label>
          <input type="text" required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className={inputCls} placeholder="Your full name" />
        </div>
        <div>
          <label className="block text-sm font-medium text-brand-dark mb-1.5">Email <span className="text-brand-red">*</span></label>
          <input type="email" required value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} className={inputCls} placeholder="you@company.com" />
        </div>
      </div>
      <div>
        <label className="block text-sm font-medium text-brand-dark mb-1.5">Phone Number <span className="text-brand-red">*</span></label>
        <input type="tel" required value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} className={inputCls} placeholder="+91 XXXXX XXXXX" />
      </div>
      <div>
        <label className="block text-sm font-medium text-brand-dark mb-1.5">Which package interests you?</label>
        <textarea rows={3} value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} className={`${inputCls} resize-none`} placeholder="Tell us about your business goals..." />
      </div>
      <button type="submit" className="w-full py-4 bg-brand-red text-white font-bold rounded-xl text-lg hover:bg-brand-red-dark hover:scale-[1.01] hover:shadow-2xl hover:shadow-red-500/25 transition-all duration-300">
        🚀 Get Package Now
      </button>
    </form>
  );
};

/* ══════════════════════════════════════════ PAGE ══════════════════════════════════════════ */
const Pricing2999 = () => {
  const [expandedCard, setExpandedCard] = useState(null);

  return (
    <div className="min-h-screen">
      <Navbar />

      {/* ── 1. HERO ── */}
      <section className="relative pt-20">
        <div className="relative py-20 md:py-32 overflow-hidden">
          <img
            src="https://images.unsplash.com/photo-1556761175-5973dc0f32e7?w=1600&q=80&auto=format"
            alt="Digital Marketing Packages"
            className="absolute inset-0 w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-br from-brand-navy/90 via-brand-navy/85 to-brand-navy/90" />

          {/* Animated accents */}
          <div className="absolute top-10 right-20 w-64 h-64 bg-brand-red/15 rounded-full blur-3xl animate-pulse" />
          <div className="absolute bottom-10 left-10 w-48 h-48 bg-blue-500/10 rounded-full blur-3xl animate-pulse delay-1000" />

          <div className="relative max-w-5xl mx-auto px-6 md:px-12 text-center">
            <div className="animate-fade-in-up">
              {/* Trust badge */}
              <div className="inline-flex items-center gap-2 px-5 py-2 bg-white/10 backdrop-blur-sm border border-white/20 rounded-full mb-8">
                <span className="w-2 h-2 bg-emerald-400 rounded-full animate-pulse" />
                <span className="text-sm font-medium text-white/90">Trusted by 500+ businesses across India</span>
              </div>

              <h2 className="text-2xl md:text-3xl font-semibold text-white/90 mb-3">
                We offer Digital Marketing Services Only At
              </h2>
              <h1 className="text-5xl md:text-7xl lg:text-8xl font-extrabold text-white leading-[1.05] mb-2">
                Starting At Just{" "}
                <span className="text-brand-red relative">
                  ₹2999
                  <span className="absolute -bottom-2 left-0 w-full h-1.5 bg-brand-red/40 rounded-full" />
                </span>
                <span className="text-3xl md:text-4xl font-bold text-white/70">/ Monthly</span>
              </h1>

              <p className="mt-8 text-lg md:text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed">
                A cost-effective digital marketing starter package designed for
                small businesses and startups. This package includes professional
                ad creation and complete ads management on selected platforms,
                helping you establish an online presence, generate leads, and
                drive targeted traffic without heavy investment.
              </p>

              <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
                <a
                  href="#packages"
                  className="inline-flex items-center gap-2 px-10 py-4 bg-brand-red text-white font-bold rounded-2xl text-lg hover:bg-brand-red-dark hover:scale-105 hover:shadow-2xl hover:shadow-red-500/30 transition-all duration-300"
                >
                  Get Package Now
                  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
                  </svg>
                </a>
                <a
                  href="https://wa.me/919999999999"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-8 py-4 bg-white/10 backdrop-blur-sm text-white font-semibold rounded-2xl border border-white/25 hover:bg-white/20 hover:border-white/40 transition-all duration-300"
                >
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>
                  Talk to Us on WhatsApp
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── TRUST STRIP ── */}
      <section className="bg-white border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-20 py-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {trustPoints.map((t) => (
              <div key={t.label} className="text-center">
                <p className="text-3xl md:text-4xl font-extrabold text-brand-dark">{t.value}</p>
                <p className="text-sm font-medium text-gray-500 mt-1">{t.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── 2. PACKAGES GRID ── */}
      <section id="packages" className="py-20 md:py-28 bg-surface">
        <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-20">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-extrabold text-brand-dark mb-4">
              Our <span className="text-brand-red">₹2999</span> Digital Marketing Packages
            </h2>
            <p className="text-lg text-gray-500 max-w-3xl mx-auto leading-relaxed">
              A budget-friendly digital marketing solution crafted for startups
              and small businesses. Under this package, we focus on strategic ad
              creation and end-to-end ads management on selected platforms to
              help you generate visibility, traffic, and leads.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {packages2999.map((pkg, i) => (
              <div
                key={pkg.title}
                className="group relative bg-white rounded-3xl border border-gray-100 overflow-hidden hover:shadow-2xl hover:shadow-black/8 hover:-translate-y-1 transition-all duration-500"
              >
                {/* Top gradient bar */}
                <div className={`h-1.5 bg-gradient-to-r ${pkg.gradient}`} />

                <div className="p-8 md:p-10">
                  {/* Header */}
                  <div className="flex items-start justify-between mb-6">
                    <div>
                      <div className={`inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-gradient-to-br ${pkg.lightGradient} mb-4`}>
                        <div className={`text-transparent bg-clip-text bg-gradient-to-br ${pkg.gradient}`}>
                          {packageIcons[pkg.icon]}
                        </div>
                      </div>
                      <h3 className="text-xl font-bold text-brand-dark">{pkg.title}</h3>
                      <p className="text-sm text-gray-500 mt-1">{pkg.tagline}</p>
                    </div>
                    <div className="text-right shrink-0">
                      <div className="flex items-baseline gap-0.5">
                        <span className="text-4xl font-extrabold text-brand-red">{pkg.price}</span>
                      </div>
                      <span className="text-sm font-medium text-gray-400">{pkg.period}</span>
                    </div>
                  </div>

                  <p className="text-gray-500 text-[15px] leading-relaxed mb-6 pb-6 border-b border-gray-100">
                    {pkg.description}
                  </p>

                  {/* Features */}
                  <div className="mb-8">
                    <p className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-4">What&apos;s included</p>
                    <ul className="space-y-3">
                      {pkg.features.map((f, j) => (
                        <li key={j} className="flex items-start gap-3">
                          <svg className="w-5 h-5 shrink-0 mt-0.5 text-emerald-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                            <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                          </svg>
                          <span className="text-sm text-gray-600">{f}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* CTA */}
                  <a
                    href="#get-started"
                    className={`block w-full py-4 rounded-xl font-bold text-center text-white bg-gradient-to-r ${pkg.gradient} hover:shadow-lg hover:scale-[1.02] transition-all duration-300`}
                  >
                    Get This Package →
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── 3. WHY CHOOSE US ── */}
      <section className="py-20 md:py-28 bg-white">
        <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-20">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-extrabold text-brand-dark text-center mb-16">
            Why Choose <span className="text-brand-red">Us</span>
          </h2>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {whyChooseUs.map((item) => (
              <div
                key={item.title}
                className="group text-center p-8 rounded-3xl bg-surface border border-gray-100 hover:bg-white hover:shadow-xl hover:shadow-black/5 hover:-translate-y-2 transition-all duration-500"
              >
                <div className="w-16 h-16 bg-brand-red/10 rounded-2xl flex items-center justify-center mx-auto mb-5 group-hover:bg-brand-red/15 group-hover:scale-110 transition-all duration-300">
                  {whyIcons[item.icon]}
                </div>
                <h4 className="text-lg font-bold text-brand-dark mb-3">{item.title}</h4>
                <p className="text-sm text-gray-500 leading-relaxed">{item.description}</p>
              </div>
            ))}
          </div>

          <div className="text-center mt-12">
            <a
              href="#get-started"
              className="inline-flex items-center gap-2 px-10 py-4 bg-brand-red text-white font-bold rounded-2xl text-lg hover:bg-brand-red-dark hover:scale-105 hover:shadow-2xl hover:shadow-red-500/25 transition-all duration-300"
            >
              Get Package
            </a>
          </div>
        </div>
      </section>

      {/* ── 4. COMPARISON TABLE ── */}
      <section className="py-20 md:py-28 bg-surface">
        <div className="max-w-5xl mx-auto px-6 md:px-12 lg:px-20">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-extrabold text-brand-dark mb-4">
              What You Get vs. <span className="text-brand-red">Market Price</span>
            </h2>
            <p className="text-lg text-gray-500">See how much you save with our ₹2,999 package</p>
          </div>

          <div className="bg-white rounded-3xl border border-gray-100 overflow-hidden shadow-lg shadow-black/5">
            <div className="grid grid-cols-3 bg-brand-dark text-white">
              <div className="p-5 font-bold text-[15px]">Service</div>
              <div className="p-5 font-bold text-[15px] text-center">Market Price</div>
              <div className="p-5 font-bold text-[15px] text-center bg-brand-red">Our Price</div>
            </div>
            {[
              { service: "WordPress Website", market: "₹15,000+", ours: "₹2,999" },
              { service: "Google Ads Management", market: "₹10,000+", ours: "₹2,999" },
              { service: "Social Media Marketing", market: "₹8,000+", ours: "₹2,999" },
              { service: "Graphic Design Package", market: "₹7,000+", ours: "₹2,999" },
            ].map((row, i) => (
              <div key={row.service} className={`grid grid-cols-3 ${i % 2 === 0 ? "bg-gray-50/50" : "bg-white"}`}>
                <div className="p-5 text-sm font-medium text-brand-dark">{row.service}</div>
                <div className="p-5 text-sm text-center text-gray-400 line-through">{row.market}</div>
                <div className="p-5 text-sm text-center font-bold text-brand-red bg-red-50/50">{row.ours}</div>
              </div>
            ))}
            <div className="grid grid-cols-3 bg-brand-dark">
              <div className="p-5 text-white font-bold text-[15px]">Total Savings</div>
              <div className="p-5 text-center text-white/50 text-sm">₹40,000+</div>
              <div className="p-5 text-center font-bold text-lg text-emerald-400 bg-brand-red/90">You Save 70%+</div>
            </div>
          </div>
        </div>
      </section>

      {/* ── 5. FINAL CTA + FORM ── */}
      <section id="get-started" className="py-20 md:py-28 bg-white">
        <div className="max-w-4xl mx-auto px-6 md:px-12 lg:px-20">
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-extrabold mb-4">
              <span className="text-brand-red">Get Started</span>{" "}
              <span className="text-brand-dark">at Just ₹2999</span>
            </h2>
            <p className="text-lg text-gray-500 max-w-2xl mx-auto">
              Launch your digital growth with our expert-managed services.
              Submit the form and our team will connect with you to get started.
            </p>
          </div>

          <div className="bg-surface rounded-3xl border border-gray-100 p-8 md:p-12 shadow-lg shadow-black/5">
            <PackageForm />
          </div>

          {/* Micro-trust */}
          <div className="flex flex-wrap items-center justify-center gap-8 mt-8">
            {[
              { icon: "🔒", text: "100% Secure" },
              { icon: "⚡", text: "Quick Onboarding" },
              { icon: "📞", text: "Free Consultation" },
              { icon: "🎯", text: "No Hidden Fees" },
            ].map((t) => (
              <div key={t.text} className="flex items-center gap-2 text-sm text-gray-500">
                <span>{t.icon}</span>
                <span className="font-medium">{t.text}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Pricing2999;
