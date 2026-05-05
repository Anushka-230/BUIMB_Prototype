const metrics = [
  {
    icon: (
      <svg className="w-6 h-6 text-brand-red" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
      </svg>
    ),
    value: "340%",
    label: "Average ROI",
  },
  {
    icon: (
      <svg className="w-6 h-6 text-brand-red" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z" />
      </svg>
    ),
    value: "250%",
    label: "Client Growth",
  },
  {
    icon: (
      <svg className="w-6 h-6 text-brand-red" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
      </svg>
    ),
    value: "8.5%",
    label: "Conversion Rate",
  },
  {
    icon: (
      <svg className="w-6 h-6 text-brand-red" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M13 10V3L4 14h7v7l9-11h-7z" />
      </svg>
    ),
    value: "3x",
    label: "Speed Optimization",
  },
];

const Hero = () => {
  return (
    <section id="hero" className="relative pt-20 overflow-hidden">
      {/* Background Image + Dark Overlay */}
      <div className="relative py-20 md:py-28 lg:py-32">
        <img
          src="https://images.unsplash.com/photo-1551434678-e076c223a692?w=1600&q=80&auto=format"
          alt=""
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-br from-brand-navy/95 via-brand-navy/90 to-brand-navy/80" />

        {/* Decorative elements */}
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-brand-red/10 rounded-full blur-3xl pointer-events-none -translate-y-1/3 translate-x-1/4" />
        <div className="absolute bottom-0 left-0 w-80 h-80 bg-blue-500/8 rounded-full blur-3xl pointer-events-none translate-y-1/3 -translate-x-1/4" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-brand-red/3 rounded-full blur-3xl pointer-events-none" />

        <div className="relative max-w-7xl mx-auto px-6 md:px-12 lg:px-20">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            {/* Left Content */}
            <div className="animate-fade-in-up">
              {/* Badge */}
              <div className="inline-flex items-center gap-2 px-5 py-2.5 bg-white/10 backdrop-blur-sm border border-white/20 rounded-full mb-8">
                <span className="w-2 h-2 bg-brand-red rounded-full animate-pulse" />
                <span className="text-sm font-medium text-white">
                  AI-Powered Marketing Solutions
                </span>
              </div>

              {/* Headline */}
              <h1 className="text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-extrabold text-white leading-[1.1] mb-6">
                Scale Your Business{" "}
                <br className="hidden md:block" />
                with{" "}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-red to-rose-400">
                  AI-Driven Marketing
                </span>
              </h1>

              {/* Description */}
              <p className="text-lg md:text-xl text-gray-300 leading-relaxed mb-10 max-w-xl">
                Transform your digital presence with data-driven strategies that
                deliver measurable results. We combine cutting-edge AI technology
                with proven marketing tactics to accelerate your growth.
              </p>

              {/* CTAs */}
              <div className="flex flex-wrap gap-4 mb-12">
                <a
                  href="#contact"
                  className="group inline-flex items-center gap-2 px-8 py-4 bg-brand-red text-white font-semibold rounded-xl hover:bg-brand-red-dark hover:scale-105 hover:shadow-xl hover:shadow-red-500/25 transition-all duration-300"
                >
                  Get Free Audit
                  <svg className="w-5 h-5 group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3"/></svg>
                </a>
                <a
                  href="#case-studies"
                  className="inline-flex items-center px-8 py-4 border-2 border-white/30 text-white font-semibold rounded-xl hover:bg-white/10 hover:border-white/60 hover:scale-105 transition-all duration-300"
                >
                  View Case Studies
                </a>
              </div>

              {/* Trust Row */}
              <div className="flex items-center gap-4">
                <div className="flex -space-x-3">
                  {[0, 1, 2, 3, 4].map((i) => (
                    <div
                      key={i}
                      className="w-10 h-10 rounded-full bg-gradient-to-br from-gray-400 to-gray-500 border-2 border-brand-navy shadow-sm"
                    />
                  ))}
                </div>
                <p className="text-sm text-gray-300">
                  Trusted by <span className="font-semibold text-white">200+</span> brands
                </p>
              </div>
            </div>

            {/* Right — Metrics Card */}
            <div className="animate-fade-in-up delay-200">
              <div className="bg-white/10 backdrop-blur-md rounded-2xl shadow-2xl shadow-black/20 border border-white/15 p-8">
                <h3 className="text-xl font-bold text-white mb-6">
                  Performance Metrics
                </h3>
                <div className="grid grid-cols-2 gap-4">
                  {metrics.map((m, i) => (
                    <div
                      key={i}
                      className="group bg-white/10 hover:bg-white/20 rounded-xl p-5 transition-all duration-300 hover:shadow-lg hover:shadow-black/10 hover:-translate-y-0.5"
                    >
                      <div className="w-12 h-12 bg-brand-red/20 rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                        {m.icon}
                      </div>
                      <p className="text-3xl font-bold text-white">
                        {m.value}
                      </p>
                      <p className="text-sm text-gray-300 mt-1">{m.label}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
