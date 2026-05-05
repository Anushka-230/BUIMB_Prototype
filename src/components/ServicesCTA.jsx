import { Link } from "react-router-dom";

const ServicesCTA = () => {
  return (
    <section className="py-20 md:py-28 relative overflow-hidden">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-brand-navy via-brand-dark to-brand-navy" />

      {/* Decorative elements */}
      <div className="absolute top-0 left-0 w-72 h-72 bg-brand-red/15 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl translate-x-1/3 translate-y-1/3" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-brand-red/5 rounded-full blur-3xl" />

      <div className="relative max-w-4xl mx-auto px-6 md:px-12 lg:px-20 text-center">
        {/* Headline */}
        <h2 className="text-3xl md:text-4xl lg:text-5xl font-extrabold text-white mb-6">
          Every Story is <span className="text-brand-red">Unique</span>
        </h2>

        {/* Subtitle */}
        <p className="text-lg text-white/70 mb-10 max-w-2xl mx-auto leading-relaxed">
          Your business deserves a custom strategy tailored to your specific
          goals. Let&apos;s write your success story together.
        </p>

        {/* CTAs */}
        <div className="flex flex-wrap items-center justify-center gap-4">
          <Link
            to="/#contact"
            className="inline-flex items-center gap-2 px-8 py-4 bg-brand-red text-white font-semibold rounded-xl hover:bg-brand-red-dark hover:scale-105 hover:shadow-xl hover:shadow-red-500/25 transition-all duration-300"
          >
            Start Your Project
            <svg
              className="w-5 h-5"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2}
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M17 8l4 4m0 0l-4 4m4-4H3"
              />
            </svg>
          </Link>
          <Link
            to="/#contact"
            className="inline-flex items-center px-8 py-4 border-2 border-white/30 text-white font-semibold rounded-xl hover:bg-white/10 hover:border-white/60 hover:scale-105 transition-all duration-300"
          >
            Schedule Consultation
          </Link>
        </div>
      </div>
    </section>
  );
};

export default ServicesCTA;
