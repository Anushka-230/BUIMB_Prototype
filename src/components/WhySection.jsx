const WhySection = () => {
  return (
    <section className="py-16 md:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-20">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-start">
          {/* Left — Heading */}
          <div>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-extrabold text-brand-dark leading-tight">
              Why BUIMB Digital Marketing are the{" "}
              <span className="text-brand-red">best in town?</span>
            </h2>
          </div>

          {/* Right — Description */}
          <div className="space-y-6">
            <p className="text-gray-600 leading-relaxed">
              At BUIMB Digital, we don&apos;t just follow trends—we set them.
              Our team of seasoned marketing strategists, data scientists, and
              creative professionals work together to deliver campaigns that
              don&apos;t just meet expectations, they exceed them.
            </p>
            <p className="text-gray-600 leading-relaxed">
              We believe in the power of data-driven decision making combined
              with creative excellence. Every strategy we develop is backed by
              thorough research, market analysis, and proven methodologies that
              have helped over 200 businesses scale their digital presence and
              achieve unprecedented growth.
            </p>
            <p className="text-gray-600 leading-relaxed">
              Our commitment to transparency, innovation, and results has made
              us the trusted partner for businesses ranging from startups to
              Fortune 500 companies.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default WhySection;
