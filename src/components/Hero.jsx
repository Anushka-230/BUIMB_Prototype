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
    <section
      id="hero"
      className="relative pt-28 md:pt-36 pb-16 md:pb-24 bg-gradient-to-br from-gray-50 via-white to-red-50/30 overflow-hidden"
    >
      {/* Decorative blob */}
      <div className="absolute top-20 right-0 w-96 h-96 bg-brand-red/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-20">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left Content */}
          <div className="animate-fade-in-up">
            {/* Badge */}
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-red-50 border border-red-100 rounded-full mb-8">
              <span className="w-2 h-2 bg-brand-red rounded-full animate-pulse" />
              <span className="text-sm font-medium text-brand-red">
                AI-Powered Marketing Solutions
              </span>
            </div>

            {/* Headline */}
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-brand-dark leading-tight mb-6">
              Scale Your Business{" "}
              <br className="hidden md:block" />
              with{" "}
              <span className="text-brand-red">
                AI-Driven Marketing
              </span>
            </h1>

            {/* Description */}
            <p className="text-lg md:text-xl text-gray-500 leading-relaxed mb-10 max-w-xl">
              Transform your digital presence with data-driven strategies that
              deliver measurable results. We combine cutting-edge AI technology
              with proven marketing tactics to accelerate your growth.
            </p>

            {/* CTAs */}
            <div className="flex flex-wrap gap-4">
              <a
                href="#contact"
                className="inline-flex items-center px-8 py-4 bg-brand-red text-white font-semibold rounded-xl hover:bg-brand-red-dark hover:scale-105 hover:shadow-xl hover:shadow-red-500/25 transition-all duration-300"
              >
                Get Free Audit
              </a>
              <a
                href="#case-studies"
                className="inline-flex items-center px-8 py-4 border-2 border-brand-red text-brand-red font-semibold rounded-xl hover:bg-red-50 hover:scale-105 transition-all duration-300"
              >
                View Case Studies
              </a>
            </div>

            {/* Trust Row */}
            <div className="flex items-center gap-4 mt-10">
              <div className="flex -space-x-3">
                {[0, 1, 2, 3, 4].map((i) => (
                  <div
                    key={i}
                    className="w-10 h-10 rounded-full bg-gradient-to-br from-gray-200 to-gray-300 border-2 border-white shadow-sm"
                  />
                ))}
              </div>
              <p className="text-sm text-gray-500">
                Trusted by <span className="font-semibold text-brand-dark">200+</span> brands
              </p>
            </div>
          </div>

          {/* Right — Metrics Card */}
          <div className="animate-fade-in-up delay-200">
            <div className="bg-white rounded-2xl shadow-2xl shadow-black/5 border border-gray-100 p-8">
              <h3 className="text-xl font-bold text-brand-dark mb-6">
                Performance Metrics
              </h3>
              <div className="grid grid-cols-2 gap-4">
                {metrics.map((m, i) => (
                  <div
                    key={i}
                    className="group bg-gray-50 hover:bg-red-50 rounded-xl p-5 transition-all duration-300 hover:shadow-md"
                  >
                    <div className="w-12 h-12 bg-brand-red-light rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                      {m.icon}
                    </div>
                    <p className="text-3xl font-bold text-brand-dark">
                      {m.value}
                    </p>
                    <p className="text-sm text-gray-500 mt-1">{m.label}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
