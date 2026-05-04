import { expertiseCards } from "../data/services";

const Expertise = () => {
  return (
    <section className="py-16 md:py-24 bg-surface">
      <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-20">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-extrabold text-brand-dark mb-4">
            Our Expertise
          </h2>
          <p className="text-lg text-gray-500 max-w-2xl mx-auto">
            Comprehensive marketing services designed to accelerate your growth
          </p>
        </div>

        {/* Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {expertiseCards.map((card, i) => (
            <div
              key={i}
              className={`group relative overflow-hidden rounded-2xl bg-gradient-to-br ${card.color} p-8 min-h-[220px] flex flex-col justify-end hover:scale-[1.02] hover:shadow-2xl transition-all duration-300 cursor-pointer`}
            >
              {/* Decorative gradient overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

              <div className="relative z-10">
                <p className="text-white/70 text-sm font-medium mb-2">
                  {card.label}
                </p>
                <h3 className="text-2xl font-bold text-white">
                  {card.title}
                </h3>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Expertise;
