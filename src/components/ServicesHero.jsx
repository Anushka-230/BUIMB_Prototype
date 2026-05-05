import { Link } from "react-router-dom";
import { allServicesData } from "../data/allServices";

const ServicesHero = () => {
  const { hero } = allServicesData;

  return (
    <section className="relative pt-20 md:pt-20">
      {/* Light gradient background */}
      <div className="bg-gradient-to-br from-gray-50 via-white to-red-50/30 py-16 md:py-24 overflow-hidden relative">
        {/* Decorative elements */}
        <div className="absolute top-0 right-0 w-96 h-96 bg-brand-red/5 rounded-full blur-3xl pointer-events-none -translate-y-1/2 translate-x-1/3" />
        <div className="absolute bottom-0 left-0 w-72 h-72 bg-blue-500/5 rounded-full blur-3xl pointer-events-none translate-y-1/2 -translate-x-1/3" />

        <div className="relative max-w-7xl mx-auto px-6 md:px-12 lg:px-20">
          {/* Breadcrumb */}
          <div className="flex items-center gap-2 text-sm mb-6 animate-fade-in-up">
            <Link
              to="/"
              className="text-gray-400 hover:text-brand-dark transition-colors"
            >
              Home
            </Link>
            <svg
              className="w-4 h-4 text-gray-400"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2}
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M9 5l7 7-7 7"
              />
            </svg>
            <span className="text-brand-red font-medium">Services</span>
          </div>

          {/* Heading */}
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-brand-dark leading-tight mb-6 animate-fade-in-up">
            {hero.title}{" "}
            <span className="text-brand-red">{hero.highlight}</span>
          </h1>

          {/* Description */}
          <p className="text-lg text-gray-500 max-w-3xl leading-relaxed animate-fade-in-up delay-100">
            {hero.description}
          </p>
        </div>
      </div>
    </section>
  );
};

export default ServicesHero;
