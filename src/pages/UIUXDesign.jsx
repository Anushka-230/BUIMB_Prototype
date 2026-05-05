import { useState } from "react";
import { Link } from "react-router-dom";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { uiuxServices, uiuxProcess, uiuxStats, uiuxFaqs, uiuxCtaImage } from "../data/uiux";

const svcGradients = ["from-rose-600 to-pink-900","from-purple-600 to-violet-900","from-blue-600 to-cyan-900","from-green-600 to-emerald-900","from-orange-500 to-amber-800","from-rose-500 to-red-900"];

const svcIcons = {
  palette: <svg className="w-6 h-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M7 21a4 4 0 01-4-4V5a2 2 0 012-2h4a2 2 0 012 2v12a4 4 0 01-4 4zm0 0h12a2 2 0 002-2v-4a2 2 0 00-2-2h-2.343M11 7.343l1.657-1.657a2 2 0 012.828 0l2.829 2.829a2 2 0 010 2.828l-8.486 8.485M7 17h.01"/></svg>,
  layout: <svg className="w-6 h-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M4 5a1 1 0 011-1h14a1 1 0 011 1v2a1 1 0 01-1 1H5a1 1 0 01-1-1V5zM4 13a1 1 0 011-1h6a1 1 0 011 1v6a1 1 0 01-1 1H5a1 1 0 01-1-1v-6zM16 13a1 1 0 011-1h2a1 1 0 011 1v6a1 1 0 01-1 1h-2a1 1 0 01-1-1v-6z"/></svg>,
  mobile: <svg className="w-6 h-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z"/></svg>,
  monitor: <svg className="w-6 h-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"/></svg>,
  users: <svg className="w-6 h-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z"/></svg>,
  star: <svg className="w-6 h-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z"/></svg>,
};

const procIcons = {
  search: <svg className="w-5 h-5 text-brand-red" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"/></svg>,
  bulb: <svg className="w-5 h-5 text-brand-red" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z"/></svg>,
  pen: <svg className="w-5 h-5 text-brand-red" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z"/></svg>,
  test: <svg className="w-5 h-5 text-brand-red" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2"/></svg>,
  code: <svg className="w-5 h-5 text-brand-red" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4"/></svg>,
  chart: <svg className="w-5 h-5 text-brand-red" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"/></svg>,
};

const statIc = {
  users: <svg className="w-6 h-6 text-brand-red" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z"/></svg>,
  trend: <svg className="w-6 h-6 text-brand-red" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6"/></svg>,
  heart: <svg className="w-6 h-6 text-brand-red" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"/></svg>,
  zap: <svg className="w-6 h-6 text-brand-red" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M13 10V3L4 14h7v7l9-11h-7z"/></svg>,
};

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

const HeroForm = () => {
  const [form, setForm] = useState({ name:"", email:"", url:"", need:"", msg:"" });
  const handleSubmit = (e) => { e.preventDefault(); alert("Thanks! We'll respond within 24 hours."); setForm({ name:"", email:"", url:"", need:"", msg:"" }); };
  const ic = "w-full px-5 py-4 border border-gray-200 rounded-xl text-brand-dark placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-brand-red/20 focus:border-brand-red transition-all text-sm";
  return (
    <div className="bg-white rounded-2xl shadow-2xl shadow-black/10 p-8 md:p-10">
      <h3 className="text-2xl font-bold text-brand-dark mb-2">Get a Free Design Audit</h3>
      <p className="text-sm text-gray-500 mb-6">Let us analyze your current design and suggest improvements</p>
      <form onSubmit={handleSubmit} className="space-y-4">
        <input type="text" placeholder="Full Name" required value={form.name} onChange={e=>setForm({...form,name:e.target.value})} className={ic}/>
        <input type="email" placeholder="Email Address" required value={form.email} onChange={e=>setForm({...form,email:e.target.value})} className={ic}/>
        <input type="url" placeholder="Website or App URL" value={form.url} onChange={e=>setForm({...form,url:e.target.value})} className={ic}/>
        <select value={form.need} onChange={e=>setForm({...form,need:e.target.value})} className={`${ic} ${!form.need?"text-gray-400":""}`}>
          <option value="">What do you need?</option>
          <option>UI Design</option><option>UX Strategy</option><option>Mobile App Design</option><option>Web Redesign</option><option>Brand Identity</option><option>Full Design System</option>
        </select>
        <textarea placeholder="Tell us about your project" rows={3} value={form.msg} onChange={e=>setForm({...form,msg:e.target.value})} className={`${ic} resize-none`}/>
        <button type="submit" className="w-full flex items-center justify-center gap-2 px-8 py-4 bg-brand-red text-white font-semibold rounded-xl hover:bg-brand-red-dark hover:scale-[1.01] hover:shadow-xl hover:shadow-red-500/25 transition-all duration-300">
          Request Free Audit
          <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8"/></svg>
        </button>
        <p className="text-center text-xs text-gray-400">Free, no obligation. We&apos;ll respond within 24 hours.</p>
      </form>
    </div>
  );
};

const UIUXDesign = () => {
  return (
    <div className="min-h-screen">
      <Navbar/>

      {/* HERO */}
      <section className="relative pt-20">
        <div className="relative py-16 md:py-24 overflow-hidden">
          <img src="https://images.unsplash.com/photo-1561070791-2526d30994b5?w=1600&q=80&auto=format" alt="" className="absolute inset-0 w-full h-full object-cover"/>
          <div className="absolute inset-0 bg-brand-navy/90"/>
          <div className="absolute top-0 right-0 w-96 h-96 bg-brand-red/10 rounded-full blur-3xl pointer-events-none -translate-y-1/2 translate-x-1/3"/>
          <div className="absolute bottom-0 left-0 w-72 h-72 bg-purple-500/5 rounded-full blur-3xl pointer-events-none translate-y-1/2 -translate-x-1/3"/>
          <div className="relative max-w-7xl mx-auto px-6 md:px-12 lg:px-20">
            <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
              <div>
                <nav className="flex items-center gap-2 text-sm text-gray-400 mb-8">
                  <Link to="/services" className="hover:text-white transition-colors">Our Services</Link>
                  <span>›</span><span className="text-white font-medium">UI/UX Design</span>
                </nav>
                <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-white leading-tight mb-6">
                  Create Experiences Users <span className="text-brand-red italic">Love</span>
                </h1>
                <p className="text-lg text-gray-300 leading-relaxed mb-10 max-w-xl">
                  Transform your digital products with stunning UI designs and intuitive UX that drive engagement, conversions, and long-term customer loyalty.
                </p>
                <div className="flex flex-wrap gap-4 mb-10">
                  <a href="#contact" className="inline-flex items-center gap-2 px-8 py-4 bg-brand-red text-white font-semibold rounded-xl hover:bg-brand-red-dark hover:scale-105 hover:shadow-xl hover:shadow-red-500/25 transition-all duration-300">Start Your Project <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3"/></svg></a>
                  <a href="#portfolio" className="inline-flex items-center px-8 py-4 border-2 border-white/30 text-white font-semibold rounded-xl hover:bg-white/10 hover:border-white/60 hover:scale-105 transition-all duration-300">View Portfolio</a>
                </div>
                <div className="flex items-center gap-3">
                  <div className="flex -space-x-2">{[...Array(4)].map((_,i)=><div key={i} className="w-9 h-9 rounded-full bg-gray-500 border-2 border-brand-navy"/>)}</div>
                  <div><p className="text-white text-sm font-semibold">Trusted by 500+ companies</p><p className="text-gray-400 text-xs">for world-class design</p></div>
                </div>
              </div>
              <div><HeroForm/></div>
            </div>
          </div>
        </div>
      </section>

      {/* SERVICES GRID */}
      <section className="py-16 md:py-24 bg-surface">
        <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-20">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-extrabold text-brand-dark mb-4">UI/UX Design Services</h2>
            <p className="text-lg text-gray-500 max-w-2xl mx-auto">Comprehensive design solutions to elevate your digital presence</p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {uiuxServices.map((s,i) => (
              <div key={s.title} className={`group relative rounded-2xl overflow-hidden h-[320px] cursor-pointer hover:-translate-y-2 hover:shadow-2xl hover:shadow-black/20 transition-all duration-300 ${!s.image ? `bg-gradient-to-br ${svcGradients[i]}` : ''}`}>
                {s.image && <img src={s.image} alt={s.title} className="absolute inset-0 w-full h-full object-cover group-hover:scale-110 transition-transform duration-500 ease-out"/>}
                {s.image && <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-black/20 group-hover:from-black/90 group-hover:via-black/50 transition-all duration-300"/>}
                <div className="absolute top-6 left-6 w-12 h-12 bg-white/15 backdrop-blur-sm rounded-xl flex items-center justify-center group-hover:scale-110 group-hover:bg-white/25 transition-all duration-300">{svcIcons[s.icon]}</div>
                <div className="absolute bottom-0 left-0 right-0 p-6">
                  <h4 className="text-xl font-bold text-white mb-2">{s.title}</h4>
                  <p className="text-white/75 text-sm leading-relaxed">{s.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* INTRO */}
      <section className="py-16 md:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-20">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-start">
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-extrabold text-brand-dark leading-tight">Design That Drives <span className="text-brand-red">Business Growth</span></h2>
            <div className="space-y-6">
              <p className="text-gray-500 text-lg leading-relaxed">Great design isn&apos;t just about aesthetics—it&apos;s about solving problems and creating experiences that convert visitors into customers. Our UI/UX design approach combines user psychology, data analysis, and creative excellence.</p>
              <p className="text-gray-500 text-lg leading-relaxed">We believe every interaction matters. From the first click to the final conversion, we craft seamless experiences that guide users naturally toward their goals while achieving yours.</p>
              <p className="text-gray-500 text-lg leading-relaxed">Our design process is rooted in research, validated through testing, and refined based on real user feedback to ensure maximum impact.</p>
            </div>
          </div>
        </div>
      </section>

      {/* PROCESS */}
      <section className="py-16 md:py-24 bg-surface">
        <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-20">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-extrabold text-brand-dark mb-4">Our Design Process</h2>
            <p className="text-lg text-gray-500 max-w-2xl mx-auto">A proven methodology that delivers exceptional results</p>
          </div>
          <div className="grid md:grid-cols-2 gap-6">
            {uiuxProcess.map((p) => (
              <div key={p.title} className="group flex items-start gap-5 bg-white rounded-2xl border border-gray-100 p-6 hover:shadow-xl hover:shadow-black/5 hover:-translate-y-0.5 transition-all duration-300">
                <div className="shrink-0 w-12 h-12 bg-brand-red-light rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300">{procIcons[p.icon]}</div>
                <div><h4 className="text-lg font-bold text-brand-dark mb-1">{p.title}</h4><p className="text-gray-500 text-sm leading-relaxed">{p.description}</p></div>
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
            <h2 className="text-3xl md:text-4xl font-extrabold text-white mb-2 italic">Design That Delivers Results</h2>
            <p className="text-white/70">Our work speaks through measurable impact</p>
          </div>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
            {uiuxStats.map((s) => (
              <div key={s.label} className="bg-white rounded-2xl p-6 text-center hover:-translate-y-1 hover:shadow-xl transition-all duration-300">
                <div className="w-12 h-12 bg-brand-red-light rounded-xl flex items-center justify-center mx-auto mb-4">{statIc[s.icon]}</div>
                <p className="text-3xl md:text-4xl font-extrabold text-brand-dark">{s.value}</p>
                <p className="text-sm font-semibold text-brand-dark mt-1">{s.label}</p>
                <p className="text-xs text-gray-400 mt-1">{s.sublabel}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 md:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-20">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
            <div>
              <div className="inline-flex items-center gap-2 px-4 py-2 bg-red-50 border border-red-100 rounded-full mb-6">
                <span className="w-2 h-2 bg-brand-red rounded-full animate-pulse"/><span className="text-sm font-medium text-brand-red">Award-Winning Design Team</span>
              </div>
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-extrabold text-brand-dark leading-tight mb-6">Transform Your Digital Experience <span className="text-brand-red">Today</span></h2>
              <p className="text-gray-500 text-lg leading-relaxed mb-8">Partner with designers who understand both the art and science of creating digital experiences that captivate users and drive business results.</p>
              <ul className="space-y-3 mb-10">
                {["Mobile-first responsive design","Accessibility compliance (WCAG)","Brand consistency across platforms","Interactive prototypes for validation","Complete design system delivery"].map((t,i)=>(
                  <li key={i} className="flex items-center gap-3"><svg className="w-5 h-5 text-brand-red shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}><path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"/></svg><span className="text-gray-600">{t}</span></li>
                ))}
              </ul>
              <div className="flex flex-wrap gap-4">
                <Link to="/#contact" className="inline-flex items-center gap-2 px-8 py-4 bg-brand-red text-white font-semibold rounded-xl hover:bg-brand-red-dark hover:scale-105 hover:shadow-xl hover:shadow-red-500/25 transition-all duration-300">Get Started Now <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3"/></svg></Link>
                <Link to="/#case-studies" className="inline-flex items-center px-8 py-4 border-2 border-brand-red text-brand-red font-semibold rounded-xl hover:bg-red-50 hover:scale-105 transition-all duration-300">See Our Work</Link>
              </div>
            </div>
            <div className="relative group">
              <div className="rounded-3xl overflow-hidden shadow-2xl shadow-black/10">
                <img src={uiuxCtaImage} alt="UI/UX Design Preview" className="w-full h-auto object-cover group-hover:scale-105 transition-transform duration-500"/>
                <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent rounded-3xl"/>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-16 md:py-24 bg-surface">
        <div className="max-w-4xl mx-auto px-6 md:px-12 lg:px-20">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-extrabold text-brand-dark mb-4">Frequently Asked <span className="text-brand-red">Questions</span></h2>
            <p className="text-lg text-gray-500">Everything you need to know about our UI/UX design services</p>
          </div>
          <div className="space-y-4">
            {uiuxFaqs.map((f,i)=><FaqItem key={i} q={f.question} a={f.answer}/>)}
          </div>
        </div>
      </section>

      <Footer/>
    </div>
  );
};

export default UIUXDesign;
