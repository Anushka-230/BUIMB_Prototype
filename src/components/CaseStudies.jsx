import { caseStudies } from "../data/services";
import SectionHeading from "./ui/SectionHeading";

const CaseStudies = () => {
  return (
    <section id="case-studies" className="py-16 md:py-24 bg-surface">
      <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-20">
        <SectionHeading
          badge="Results"
          title="Real results from"
          highlight="real businesses."
          description="See how we've helped companies like yours achieve exponential growth."
        />

        {/* Cards */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {caseStudies.map((study, i) => (
            <div
              key={i}
              className="group bg-white rounded-3xl border border-gray-100 p-8 md:p-10 hover:shadow-premium hover:-translate-y-2 transition-all duration-500"
            >
              {/* Category Badge */}
              <span className="text-sm font-semibold text-brand-red">
                {study.category}
              </span>

              {/* Company */}
              <h3 className="text-2xl font-bold text-brand-dark mt-2 mb-4">
                {study.company}
              </h3>

              {/* Big Metric */}
              <p className="text-5xl font-extrabold text-brand-red mb-1">
                {study.metric}
              </p>
              <p className="text-sm text-gray-500 mb-6">{study.metricLabel}</p>

              {/* Description */}
              <p className="text-gray-500 leading-relaxed mb-8">
                {study.description}
              </p>

              {/* Stats */}
              <div className="space-y-3 border-t border-gray-100 pt-6">
                {study.stats.map((stat, j) => (
                  <div key={j} className="flex justify-between items-center">
                    <span className="text-sm text-gray-500">{stat.label}</span>
                    <span className="text-sm font-bold text-brand-dark">
                      {stat.value}
                    </span>
                  </div>
                ))}
              </div>

              {/* Link */}
              <a
                href="#"
                className="inline-flex items-center gap-2 mt-6 text-brand-red font-semibold text-sm hover:gap-3 transition-all duration-300"
              >
                Read Full Case Study
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CaseStudies;
