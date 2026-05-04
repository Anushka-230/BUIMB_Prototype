const contactInfo = [
  { label: "Email", value: "hello@buimbdigital.com" },
  { label: "Phone", value: "+1 (555) 123-4567" },
  { label: "Hours", value: "Mon-Fri: 9AM - 6PM PST" },
];

const MapSection = () => {
  return (
    <section className="py-16 md:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-20">
        {/* Header */}
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-extrabold text-brand-dark mb-4">
            Our Location
          </h2>
          <p className="text-lg text-gray-500">
            Visit us at our headquarters in San Francisco
          </p>
        </div>

        {/* Map Placeholder */}
        <div className="relative bg-gray-100 rounded-2xl overflow-hidden shadow-lg max-w-4xl mx-auto">
          {/* Map area */}
          <div className="h-72 md:h-96 flex flex-col items-center justify-center relative">
            {/* Grid lines to simulate map */}
            <div className="absolute inset-0 opacity-10">
              <div className="grid grid-cols-8 grid-rows-6 h-full w-full">
                {Array.from({ length: 48 }).map((_, i) => (
                  <div key={i} className="border border-gray-300" />
                ))}
              </div>
            </div>

            {/* Location Pin */}
            <div className="relative z-10 flex flex-col items-center">
              <div className="w-14 h-14 bg-brand-red rounded-full flex items-center justify-center shadow-lg shadow-red-500/30 mb-4">
                <svg
                  className="w-7 h-7 text-white"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={2}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
                  />
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
                  />
                </svg>
              </div>
              <p className="text-lg font-semibold text-brand-dark">
                123 Marketing Street
              </p>
              <p className="text-sm text-gray-500">
                San Francisco, CA 94102
              </p>
            </div>
          </div>

          {/* Contact Info Bar */}
          <div className="bg-white border-t border-gray-100 px-6 py-6">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-4">
              {contactInfo.map((info, i) => (
                <div key={i} className="text-center">
                  <p className="text-sm text-brand-red font-medium mb-1">
                    {info.label}
                  </p>
                  <p className="text-base font-semibold text-brand-dark">
                    {info.value}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default MapSection;
