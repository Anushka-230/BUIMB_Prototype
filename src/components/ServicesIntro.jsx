import { allServicesData } from "../data/allServices";

const { intro } = allServicesData;

const ServicesIntro = () => {
  return (
    <section className="py-16 md:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-20">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Left — Text */}
          <div>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-extrabold text-brand-dark leading-tight mb-6">
              {intro.title}{" "}
              <span className="italic text-brand-red">
                {intro.titleHighlight}
              </span>
              , {intro.subtitle}{" "}
              <span className="italic text-brand-red">
                {intro.subtitleHighlight}
              </span>
            </h2>
            <p className="text-gray-500 text-lg leading-relaxed">
              {intro.description}
            </p>
          </div>

          {/* Right — Analytics Dashboard Mockup */}
          <div className="relative">
            <div className="bg-gradient-to-br from-rose-50 via-purple-50 to-blue-50 rounded-3xl p-8 md:p-10 shadow-lg shadow-black/5">
              {/* Mockup Header */}
              <div className="flex items-center gap-3 mb-6">
                <div className="w-3 h-3 rounded-full bg-red-400" />
                <div className="w-3 h-3 rounded-full bg-yellow-400" />
                <div className="w-3 h-3 rounded-full bg-green-400" />
                <span className="ml-2 text-xs text-gray-400 font-mono">
                  analytics-dashboard
                </span>
              </div>

              {/* Dashboard Content */}
              <div className="space-y-4">
                {/* Mini chart bars */}
                <div className="bg-white rounded-2xl p-6 shadow-sm">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-10 h-10 bg-brand-red-light rounded-xl flex items-center justify-center">
                      <svg
                        className="w-5 h-5 text-brand-red"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                        strokeWidth={2}
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"
                        />
                      </svg>
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-brand-dark">
                        Analytics Dashboard
                      </p>
                      <p className="text-xs text-gray-400">
                        Real-time performance
                      </p>
                    </div>
                  </div>

                  {/* Mini bar chart */}
                  <div className="flex items-end gap-2 h-20">
                    {[40, 65, 45, 80, 55, 90, 70, 85, 60, 95, 75, 88].map(
                      (h, i) => (
                        <div
                          key={i}
                          className="flex-1 rounded-t-sm transition-all duration-500"
                          style={{
                            height: `${h}%`,
                            background: `linear-gradient(to top, #DC2626, ${h > 70 ? "#EF4444" : "#FCA5A5"})`,
                            opacity: 0.7 + (h / 100) * 0.3,
                          }}
                        />
                      )
                    )}
                  </div>
                </div>

                {/* Stats row */}
                <div className="grid grid-cols-3 gap-3">
                  {[
                    { label: "Traffic", value: "+247%", color: "text-green-600" },
                    { label: "Leads", value: "+185%", color: "text-blue-600" },
                    { label: "Revenue", value: "+320%", color: "text-brand-red" },
                  ].map((stat, i) => (
                    <div
                      key={i}
                      className="bg-white rounded-xl p-4 shadow-sm text-center"
                    >
                      <p className={`text-lg font-bold ${stat.color}`}>
                        {stat.value}
                      </p>
                      <p className="text-xs text-gray-400">{stat.label}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Floating accent */}
            <div className="absolute -bottom-4 -right-4 w-24 h-24 bg-brand-red/10 rounded-full blur-2xl pointer-events-none" />
          </div>
        </div>
      </div>
    </section>
  );
};

export default ServicesIntro;
