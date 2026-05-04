import { pricingPlans } from "../data/pricing";

const Pricing = () => {
  return (
    <section id="pricing" className="py-16 md:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-20">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-extrabold text-brand-dark mb-4">
            Transparent Pricing
          </h2>
          <p className="text-lg text-gray-500 max-w-2xl mx-auto">
            Choose a plan that fits your budget and growth stage. No hidden
            fees, cancel anytime.
          </p>
        </div>

        {/* Cards */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 items-start">
          {pricingPlans.map((plan, i) => (
            <div
              key={i}
              className={`relative rounded-3xl p-8 md:p-10 transition-all duration-300 hover:-translate-y-1 ${
                plan.highlighted
                  ? "bg-brand-red text-white shadow-2xl shadow-red-500/25 scale-[1.02] lg:scale-105"
                  : "bg-white border border-gray-200 hover:shadow-xl hover:shadow-black/5"
              }`}
            >
              {/* Badge */}
              {plan.badge && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                  <span className="inline-flex items-center px-5 py-1.5 bg-brand-dark text-white text-sm font-semibold rounded-full shadow-lg">
                    {plan.badge}
                  </span>
                </div>
              )}

              {/* Plan Name */}
              <h3
                className={`text-xl font-bold text-center mb-4 ${
                  plan.highlighted ? "text-white" : "text-brand-dark"
                }`}
              >
                {plan.name}
              </h3>

              {/* Price */}
              <div className="text-center mb-4">
                <span
                  className={`text-5xl font-extrabold ${
                    plan.highlighted ? "text-white" : "text-brand-dark"
                  }`}
                >
                  {plan.price}
                </span>
                {plan.period && (
                  <span
                    className={`text-lg ${
                      plan.highlighted ? "text-white/80" : "text-gray-400"
                    }`}
                  >
                    {plan.period}
                  </span>
                )}
              </div>

              {/* Description */}
              <p
                className={`text-center text-sm mb-8 ${
                  plan.highlighted ? "text-white/80" : "text-gray-500"
                }`}
              >
                {plan.description}
              </p>

              {/* Features */}
              <ul className="space-y-4 mb-10">
                {plan.features.map((feature, j) => (
                  <li key={j} className="flex items-start gap-3">
                    <svg
                      className={`w-5 h-5 shrink-0 mt-0.5 ${
                        plan.highlighted ? "text-white" : "text-brand-red"
                      }`}
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                      strokeWidth={2.5}
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M5 13l4 4L19 7"
                      />
                    </svg>
                    <span
                      className={`text-sm ${
                        plan.highlighted ? "text-white/90" : "text-gray-600"
                      }`}
                    >
                      {feature}
                    </span>
                  </li>
                ))}
              </ul>

              {/* CTA */}
              <button
                className={`w-full py-4 rounded-xl font-semibold text-base transition-all duration-300 hover:scale-[1.02] hover:shadow-lg ${
                  plan.highlighted
                    ? "bg-white text-brand-red hover:shadow-white/25"
                    : "bg-brand-red text-white hover:bg-brand-red-dark hover:shadow-red-500/25"
                }`}
              >
                {plan.cta}
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Pricing;
