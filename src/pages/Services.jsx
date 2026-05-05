import Navbar from "../components/Navbar";
import ServicesHero from "../components/ServicesHero";
import ServicesIntro from "../components/ServicesIntro";
import AllServicesGrid from "../components/AllServicesGrid";
import ServicesWhyUs from "../components/ServicesWhyUs";
import ServicesTrustStats from "../components/ServicesTrustStats";
import ServicesProcess from "../components/ServicesProcess";
import ServicesCTA from "../components/ServicesCTA";
import ContactForm from "../components/ContactForm";
import Footer from "../components/Footer";

const Services = () => {
  return (
    <div className="min-h-screen">
      <Navbar />
      <ServicesHero />
      <ServicesIntro />
      <AllServicesGrid />
      <ServicesWhyUs />
      <ServicesTrustStats />
      <ServicesProcess />
      <ServicesCTA />
      <ContactForm />
      <Footer />
    </div>
  );
};

export default Services;
