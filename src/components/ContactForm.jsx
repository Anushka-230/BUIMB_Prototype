import { useState } from "react";

const ContactForm = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    website: "",
    goals: "",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Form submission logic would go here
    alert("Thanks! We'll be in touch within 24 hours.");
    setFormData({ name: "", email: "", phone: "", website: "", goals: "" });
  };

  const nextSteps = [
    "We analyze your current marketing performance",
    "Identify growth opportunities and quick wins",
    "Create a custom strategy for your business",
    "Schedule a call to discuss the roadmap",
  ];

  return (
    <section id="contact" className="py-16 md:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-20">
        <div className="grid lg:grid-cols-5 gap-12 lg:gap-16">
          {/* Left — Form */}
          <div className="lg:col-span-3">
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-extrabold text-brand-dark mb-3">
              Ready to Grow?
            </h2>
            <p className="text-lg text-gray-500 mb-10">
              Get a free marketing audit and discover opportunities to
              accelerate your growth.
            </p>

            <form onSubmit={handleSubmit} className="space-y-5">
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="Full Name"
                required
                className="w-full px-5 py-4 border border-gray-200 rounded-xl text-brand-dark placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-brand-red/20 focus:border-brand-red transition-all"
              />
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="Email Address"
                required
                className="w-full px-5 py-4 border border-gray-200 rounded-xl text-brand-dark placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-brand-red/20 focus:border-brand-red transition-all"
              />
              <input
                type="tel"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                placeholder="Phone Number"
                className="w-full px-5 py-4 border border-gray-200 rounded-xl text-brand-dark placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-brand-red/20 focus:border-brand-red transition-all"
              />
              <input
                type="url"
                name="website"
                value={formData.website}
                onChange={handleChange}
                placeholder="Website URL"
                className="w-full px-5 py-4 border border-gray-200 rounded-xl text-brand-dark placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-brand-red/20 focus:border-brand-red transition-all"
              />
              <textarea
                name="goals"
                value={formData.goals}
                onChange={handleChange}
                placeholder="Tell us about your goals"
                rows={4}
                className="w-full px-5 py-4 border border-gray-200 rounded-xl text-brand-dark placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-brand-red/20 focus:border-brand-red transition-all resize-none"
              />

              <button
                type="submit"
                className="w-full flex items-center justify-center gap-2 px-8 py-4 bg-brand-red text-white font-semibold rounded-xl hover:bg-brand-red-dark hover:scale-[1.01] hover:shadow-xl hover:shadow-red-500/25 transition-all duration-300"
              >
                Get Free Audit
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
                </svg>
              </button>

              <p className="text-center text-sm text-gray-400">
                No spam, guaranteed. We&apos;ll respond within 24 hours.
              </p>
            </form>
          </div>

          {/* Right — Contact Info + Steps */}
          <div className="lg:col-span-2 space-y-8">
            {/* Get in Touch */}
            <div className="bg-surface rounded-2xl p-8">
              <h3 className="text-xl font-bold text-brand-dark mb-6">
                Get in Touch
              </h3>
              <div className="space-y-5">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-brand-red-light rounded-xl flex items-center justify-center shrink-0">
                    <svg className="w-5 h-5 text-brand-red" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                    </svg>
                  </div>
                  <div>
                    <p className="text-sm text-gray-500">Email</p>
                    <p className="text-base font-semibold text-brand-dark">
                      hello@buimbdigital.com
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-brand-red-light rounded-xl flex items-center justify-center shrink-0">
                    <svg className="w-5 h-5 text-brand-red" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                    </svg>
                  </div>
                  <div>
                    <p className="text-sm text-gray-500">Phone</p>
                    <p className="text-base font-semibold text-brand-dark">
                      +1 (555) 123-4567
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-brand-red-light rounded-xl flex items-center justify-center shrink-0">
                    <svg className="w-5 h-5 text-brand-red" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                      <path strokeLinecap="round" strokeLinejoin="round" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                    </svg>
                  </div>
                  <div>
                    <p className="text-sm text-gray-500">Office</p>
                    <p className="text-base font-semibold text-brand-dark">
                      123 Marketing Street
                    </p>
                    <p className="text-sm text-gray-500">
                      San Francisco, CA 94102
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* What Happens Next */}
            <div className="bg-gradient-to-br from-red-50 to-rose-50 rounded-2xl p-8">
              <h3 className="text-xl font-bold text-brand-dark mb-6">
                What Happens Next?
              </h3>
              <div className="space-y-4">
                {nextSteps.map((step, i) => (
                  <div key={i} className="flex items-start gap-4">
                    <span className="shrink-0 w-8 h-8 bg-brand-red rounded-full flex items-center justify-center text-white text-sm font-bold">
                      {i + 1}
                    </span>
                    <p className="text-gray-600 text-sm pt-1">{step}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactForm;
