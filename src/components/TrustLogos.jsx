const brands = ["TCS", "Infosys", "Dell", "Wipro", "Cognizant", "Adobe"];

const TrustLogos = () => {
  return (
    <section className="py-12 md:py-16 bg-white border-y border-gray-100">
      <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-20">
        <p className="text-center text-xs font-bold text-gray-400 uppercase tracking-[0.2em] mb-10">
          Trusted by 200+ brands worldwide
        </p>
        <div className="flex flex-wrap items-center justify-center gap-10 md:gap-20">
          {brands.map((brand) => (
            <span
              key={brand}
              className="text-2xl md:text-3xl font-extrabold text-gray-300 hover:text-brand-dark transition-colors duration-300 cursor-default select-none grayscale opacity-80 hover:grayscale-0 hover:opacity-100"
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
