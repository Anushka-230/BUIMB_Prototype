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
          <h2 className="text-3xl md:text-5xl font-extrabold text-brand-dark mb-4">
            Our Location
          </h2>
          <p className="text-lg text-gray-500">
            Visit us at our headquarters in Bengaluru, India
          </p>
        </div>

        {/* Map Container */}
        <div className="relative max-w-5xl mx-auto rounded-2xl overflow-hidden shadow-2xl group">

          {/* Google Map with Hover Zoom */}
          <div className="overflow-hidden">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d1943.5724224633138!2d77.5896831!3d13.0264467!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bae17b9747bf971%3A0x8734e3c6e6238c19!2sCBI%20Main%20Rd%2C%20Bengaluru%2C%20Karnataka!5e0!3m2!1sen!2sin!4v1777895542364!5m2!1sen!2sin"
              className="w-full h-80 md:h-[420px] transition-transform duration-700 ease-out group-hover:scale-105"
              style={{ border: 0 }}
              loading="lazy"
              allowFullScreen
            ></iframe>
          </div>

        </div>
      </div>
    </section>
  );
};

export default MapSection;
