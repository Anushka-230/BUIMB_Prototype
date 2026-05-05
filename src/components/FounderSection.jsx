import { Link } from "react-router-dom";
import teamMeetingImg from "../assets/team-meeting.png";

const FounderSection = () => {
  return (
    <section className="py-16 md:py-24 bg-surface">
      <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-20">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Left — Story */}
          <div>
            {/* Badge */}
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-red-50 border border-red-100 rounded-full mb-6">
              <span className="w-2 h-2 bg-brand-red rounded-full animate-pulse" />
              <span className="text-sm font-medium text-brand-red">
                Get Best IT Solution 2026
              </span>
            </div>

            {/* Heading */}
            <h2 className="text-3xl md:text-4xl font-extrabold text-brand-dark leading-tight mb-8">
              Inspiring Tech Needs For Business
            </h2>

            {/* Description */}
            <div className="space-y-5 mb-8">
              <p className="text-gray-600 leading-relaxed">
                Founded in 2018, BUIMB Digital started with a simple mission: to
                make enterprise-grade digital marketing accessible to businesses
                of all sizes. What began as a small team of passionate marketers
                has grown into a full-service agency trusted by over 200 brands
                worldwide.
              </p>
              <p className="text-gray-600 leading-relaxed">
                Our founder, Dr. Akshat Singh Bisht, saw a gap in the market for
                transparent, results-driven marketing that prioritizes long-term
                growth over short-term gains. Today, we continue to push
                boundaries and set new standards in the digital marketing
                industry.
              </p>
            </div>

            {/* Founder */}
            <div className="mb-8">
              <p className="text-lg font-bold text-brand-dark">
                Dr. Akshat Singh Bisht
              </p>
              <p className="text-sm text-gray-500">
                Founder & CEO, BUIMB Digital
              </p>
            </div>

            {/* CTA */}
            <Link
              to="/#contact"
              className="inline-flex items-center gap-2 px-7 py-3.5 bg-brand-red text-white font-semibold rounded-xl hover:bg-brand-red-dark hover:scale-105 hover:shadow-xl hover:shadow-red-500/25 transition-all duration-300"
            >
              Get Started
              <svg
                className="w-4 h-4"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2}
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M17 8l4 4m0 0l-4 4m4-4H3"
                />
              </svg>
            </Link>
          </div>

          {/* Right — Image */}
          <div className="relative">
            <div className="relative rounded-2xl overflow-hidden shadow-2xl shadow-black/10">
              <img
                src={teamMeetingImg}
                alt="BUIMB Digital team meeting"
                className="w-full h-auto object-cover"
              />
              {/* Subtle overlay gradient */}
              <div className="absolute inset-0 bg-gradient-to-t from-brand-dark/10 to-transparent" />
            </div>
            {/* Decorative element */}
            <div className="absolute -bottom-4 -right-4 w-24 h-24 bg-brand-red/10 rounded-2xl -z-10" />
            <div className="absolute -top-4 -left-4 w-16 h-16 bg-brand-red/5 rounded-2xl -z-10" />
          </div>
        </div>
      </div>
    </section>
  );
};

export default FounderSection;
