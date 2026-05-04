const brands = ["TCS", "Infosys", "Dell", "Wipro", "Cognizant", "Adobe"];

const TrustLogos = () => {
  return (
    <section className="py-12 md:py-16 bg-white border-y border-gray-100">
      <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-20">
        <p className="text-center text-sm font-medium text-gray-400 uppercase tracking-wider mb-10">
          Trusted by 200+ brands worldwide
        </p>
        <div className="flex flex-wrap items-center justify-center gap-8 md:gap-16">
          {brands.map((brand) => (
            <span
              key={brand}
              className="text-2xl md:text-3xl font-bold text-gray-300 hover:text-gray-500 transition-colors duration-300 cursor-default select-none"
            >
              {brand}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TrustLogos;
