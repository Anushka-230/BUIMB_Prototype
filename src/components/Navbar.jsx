import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { ChevronDown } from "lucide-react";

const navLinks = [
  { label: "Home", href: "/" },
  {
    label: "Our Services",
    href: "/#services",
    children: [
      { label: "All Services", href: "/services" },
      {
        label: "Design & Development",
        children: [
          { label: "App Development Service", href: "/services/web" },
          { label: "UI/UX Design Service", href: "/services/ui-ux" },
          { label: "Website Development Service", href: "/services/website" },
        ],
      },
      {
        label: "Social Media Services",
        children: [
          { label: "Social Media Marketing Service", href: "/services/social-media" },
          { label: "Social Media Management Service", href: "/services/social-media-management" },
        ],
      },
      {
        label: "Ecommerce Services",
        children: [
          { label: "E-Commerce Services", href: "/services/ecommerce" },
          { label: "E-Commerce Marketplace Management Service", href: "/services/ecommerce-marketplace" },
        ],
      },
      {
        label: "SEO & PPC Services",
        children: [
          { label: "Pay Per Click (PPC) Advertising Services", href: "/services/ppc" },
          { label: "SEO Service", href: "/services/seo" },
          { label: "AEO – Answer Engine Optimization Service", href: "/services/aeo" },
          { label: "Video Marketing Service", href: "/services/video-marketing" },
        ],
      },
      {
        label: "Other Services",
        children: [
          { label: "Consulting", href: "/services/consulting" },
        ],
      },
    ],
  },
  {
    label: "Pricing & Packages",
    children: [
      { label: "₹2999 Digital Marketing Packages", href: "/pricing/2999" },
      { label: "₹25999 Digital Marketing Packages", href: "/pricing/25999" },
    ],
  },
  { label: "Case Studies", href: "/#case-studies" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/#contact" },
];

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => (document.body.style.overflow = "");
  }, [mobileOpen]);

  const handleNavClick = (href) => {
    setMobileOpen(false);
    if (href.startsWith("/#") && location.pathname === "/") {
      const el = document.querySelector(href.replace("/", ""));
      if (el) el.scrollIntoView({ behavior: "smooth" });
    }
  };

  const isActive = (href) => {
    if (href === "/about") return location.pathname === "/about";
    if (href === "/services" || href === "/#services")
      return location.pathname === "/services";
    if (href === "/") return location.pathname === "/" && !location.hash;
    return false;
  };

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled
          ? "bg-white/90 backdrop-blur-xl shadow-lg shadow-black/5"
          : "bg-white"
        }`}
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-20">
        <div className="flex items-center justify-between h-16 md:h-20">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-0.5">
            <span className="text-xl font-extrabold text-brand-red">
              BUIMB
            </span>
            <span className="text-xl font-bold text-brand-dark">
              Digital
            </span>
          </Link>

          {/* Desktop */}
          <div className="hidden lg:flex items-center gap-8">
            {navLinks.map((link) => (
              <div key={link.label} className="relative group">

                {/* MAIN LINK */}
                {link.children ? (
                  <span
                    className={`relative cursor-pointer text-sm font-medium transition flex items-center gap-1 ${isActive(link.href)
                        ? "text-brand-dark after:w-full"
                        : "text-gray-600 hover:text-brand-dark"
                      } after:absolute after:left-0 after:-bottom-1 after:h-[2px] after:w-0 after:bg-brand-red after:transition-all after:duration-300 hover:after:w-full`}
                  >
                    {link.label}
                    <ChevronDown size={14} className="transition-transform duration-200 group-hover:rotate-180" />
                  </span>
                ) : (
                  <Link
                    to={link.href}
                    onClick={() => handleNavClick(link.href)}
                    className={`relative text-sm font-medium transition ${isActive(link.href)
                        ? "text-brand-dark font-bold"
                        : "text-gray-600 hover:text-brand-dark"
                      } after:absolute after:left-0 after:-bottom-1 after:h-[2px] after:w-0 after:bg-brand-red after:transition-all after:duration-300 hover:after:w-full`}
                  >
                    {link.label}
                  </Link>
                )}

                {/* DROPDOWN */}
                {link.children && (
                  <div className="absolute left-0 top-full mt-2 w-[280px] bg-white border border-gray-100 shadow-premium rounded-2xl p-3 opacity-0 invisible group-hover:visible group-hover:opacity-100 transition duration-200 z-50 before:absolute before:-top-4 before:left-0 before:w-full before:h-4">

                    {link.children.map((item, idx) => (
                      <div key={idx} className="relative group/item">

                        {/* SIMPLE LINK (All Services) */}
                        {!item.children ? (
                          <Link
                            to={item.href}
                            className="block px-4 py-2 text-sm text-gray-800 hover:bg-gray-100 rounded"
                          >
                            {item.label}
                          </Link>
                        ) : (
                          <>
                            {/* CATEGORY */}
                            <div className="px-4 py-2 text-sm font-medium text-gray-800 hover:bg-gray-100 rounded cursor-pointer">
                              {item.label}
                            </div>

                            {/* SUBMENU */}
                            <div className="absolute left-full top-0 ml-1 w-[260px] bg-white border border-gray-100 shadow-premium rounded-2xl p-3 opacity-0 invisible group-hover/item:visible group-hover/item:opacity-100 transition duration-200 before:absolute before:-left-4 before:top-0 before:w-4 before:h-full">

                              {item.children.map((sub, i) => (
                                <Link
                                  key={i}
                                  to={sub.href}
                                  className="block px-4 py-2 text-sm text-gray-600 hover:bg-gray-100 rounded"
                                >
                                  {sub.label}
                                </Link>
                              ))}

                            </div>
                          </>
                        )}
                      </div>
                    ))}

                  </div>
                )}
              </div>
            ))}

            <Link
              to="/#contact"
              className="px-6 py-2.5 bg-brand-red text-white text-[15px] font-bold rounded-xl btn-premium hover:bg-brand-red-dark"
            >
              Get In Touch
            </Link>
          </div>

          {/* Mobile Toggle */}
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="lg:hidden p-2"
          >
            ☰
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileOpen && (
        <div className="lg:hidden bg-white p-6 space-y-3">
          {navLinks.map((link) => (
            <Link
              key={link.label}
              to={link.href}
              onClick={() => handleNavClick(link.href)}
              className="block text-gray-700 py-2"
            >
              {link.label}
            </Link>
          ))}
        </div>
      )}
    </nav>
  );
};

export default Navbar;