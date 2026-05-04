import Navbar from "../components/Navbar";
import AboutHero from "../components/AboutHero";
import WhySection from "../components/WhySection";
import MissionVision from "../components/MissionVision";
import CoreValues from "../components/CoreValues";
import FounderSection from "../components/FounderSection";
import MapSection from "../components/MapSection";
import Footer from "../components/Footer";

const About = () => {
  return (
    <div className="min-h-screen">
      <Navbar />
      <AboutHero />
      <WhySection />
      <MissionVision />
      <CoreValues />
      <FounderSection />
      <MapSection />
      <Footer />
    </div>
  );
};

export default About;
