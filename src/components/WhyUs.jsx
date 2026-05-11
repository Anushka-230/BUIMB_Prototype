import SectionHeading from "./ui/SectionHeading";

const features = [
  {
    icon: (
      <svg className="w-6 h-6 text-brand-red" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" />
      </svg>
    ),
    title: "AI-Powered Insights",
    description:
      "Leverage cutting-edge AI to uncover hidden opportunities and optimize campaigns in real-time.",
  },
  {
    icon: (
      <svg className="w-6 h-6 text-brand-red" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
      </svg>
    ),
    title: "Proven Track Record",
    description:
      "200+ successful campaigns with an average 340% ROI across diverse industries.",
  },
  {
    icon: (
      <svg className="w-6 h-6 text-brand-red" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M13 10V3L4 14h7v7l9-11h-7z" />
      </svg>
    ),
    title: "Rapid Implementation",
    description:
      "See results in 30 days or less with our agile marketing methodology.",
  },
  {
    icon: (
      <svg className="w-6 h-6 text-brand-red" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z" />
      </svg>
    ),
    title: "Dedicated Support",
    description:
      "Work with a dedicated team of specialists committed to your success.",
  },
];

const processSteps = [
  "Strategy Development",
  "Campaign Execution",
  "Performance Tracking",
  "Continuous Optimization",
];

const WhyUs = () => {
  return (
    <section id="why-us" className="py-16 md:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-20">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-start">
          {/* Left Side */}
          <div>
            <SectionHeading
              align="left"
              badge="Why Us"
              title="Why Choose"
              highlight="BUIMB Digital?"
              description="We don't just run campaigns—we build growth engines that scale with your business."
            />

            <div className="space-y-8">
              {features.map((f, i) => (
                <div key={i} className="flex gap-5 group">
                  <div className="shrink-0 w-14 h-14 bg-brand-red-light rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                    {f.icon}
                  </div>
                  <div>
                    <h4 className="text-lg font-bold text-brand-dark mb-1">
                      {f.title}
                    </h4>
                    <p className="text-gray-500 leading-relaxed">
                      {f.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right Side — Process Steps */}
          <div className="bg-gradient-to-br from-red-50 to-rose-50 rounded-3xl p-8 md:p-10">
            <div className="space-y-5">
              {processSteps.map((step, i) => (
                <div
                  key={i}
                  className="group flex items-center gap-4 bg-white rounded-2xl px-6 py-5 shadow-sm border border-gray-100 hover:shadow-premium hover:-translate-y-1 transition-all duration-300"
                >
                  <div className="shrink-0 w-10 h-10 bg-brand-red rounded-full flex items-center justify-center">
                    <svg className="w-5 h-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <span className="text-lg font-semibold text-brand-dark">
                    {step}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default WhyUs;
