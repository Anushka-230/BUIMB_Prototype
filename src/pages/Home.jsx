import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import TrustLogos from "../components/TrustLogos";
import Services from "../components/Services";
import WhyUs from "../components/WhyUs";
import CaseStudies from "../components/CaseStudies";
import Pricing from "../components/Pricing";
import Expertise from "../components/Expertise";
import ContactForm from "../components/ContactForm";
import CTA from "../components/CTA";
import Footer from "../components/Footer";

const Home = () => {
  return (
    <div className="min-h-screen">
      <Navbar />
      <Hero />
      <TrustLogos />
      <Services />
      <WhyUs />
      <CaseStudies />
      <Pricing />
      <Expertise />
      <ContactForm />
      <CTA />
      <Footer />
    </div>
  );
};

export default Home;
