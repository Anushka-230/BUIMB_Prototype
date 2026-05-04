const CTA = () => {
  return (
    <section className="py-20 md:py-28 bg-brand-red relative overflow-hidden">
      {/* Decorative elements */}
      <div className="absolute top-0 left-0 w-72 h-72 bg-white/5 rounded-full -translate-x-1/2 -translate-y-1/2" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-white/5 rounded-full translate-x-1/3 translate-y-1/3" />

      <div className="relative max-w-4xl mx-auto px-6 md:px-12 lg:px-20 text-center">
        {/* Badge */}
        <div className="inline-flex items-center gap-2 px-5 py-2 bg-white/15 backdrop-blur-sm border border-white/20 rounded-full mb-8">
          <svg className="w-5 h-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" />
          </svg>
          <span className="text-white text-sm font-medium">
            Limited Spots Available
          </span>
        </div>

        {/* Headline */}
        <h2 className="text-3xl md:text-4xl lg:text-5xl font-extrabold text-white mb-6">
          Let&apos;s Build Your Growth Engine
        </h2>

        {/* Subtitle */}
        <p className="text-lg text-white/80 mb-10 max-w-2xl mx-auto">
          Join 200+ successful businesses that trust BUIMB Digital to scale
          their marketing. Get started with a free audit today.
        </p>

        {/* CTAs */}
        <div className="flex flex-wrap items-center justify-center gap-4">
          <a
            href="#contact"
            className="inline-flex items-center px-8 py-4 bg-white text-brand-red font-semibold rounded-xl hover:bg-gray-100 hover:scale-105 hover:shadow-xl transition-all duration-300"
          >
            Get Free Audit
          </a>
          <a
            href="#contact"
            className="inline-flex items-center px-8 py-4 border-2 border-white/50 text-white font-semibold rounded-xl hover:bg-white/10 hover:border-white hover:scale-105 transition-all duration-300"
          >
            Schedule a Call
          </a>
        </div>

        {/* Trust line */}
        <p className="text-white/60 text-sm mt-8">
          No credit card required • Free consultation • Quick response
        </p>
      </div>
    </section>
  );
};

export default CTA;
