import { expertiseCards } from "../data/services";

// Dynamically import all images from assets folder
const imageModules = import.meta.glob("../assets/*.{jpg,jpeg,png}", {
  eager: true,
});

// Build a lookup: filename -> resolved URL
const imageMap = {};
for (const path in imageModules) {
  const filename = path.split("/").pop();
  imageMap[filename] = imageModules[path].default;
}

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
              className="group relative overflow-hidden rounded-2xl min-h-[260px] flex flex-col justify-end hover:scale-[1.02] hover:shadow-2xl transition-all duration-300 cursor-pointer"
            >
              {/* Background Image */}
              {card.image && imageMap[card.image] ? (
                <img
                  src={imageMap[card.image]}
                  alt={card.title}
                  className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
              ) : (
                <div
                  className={`absolute inset-0 bg-gradient-to-br ${card.color}`}
                />
              )}

              {/* Gradient overlay for text readability */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-black/10 group-hover:from-black/80 transition-all duration-300" />

              {/* Content */}
              <div className="relative z-10 p-8">
                <p className="text-white/70 text-sm font-medium mb-2 group-hover:text-white/90 transition-colors">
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
