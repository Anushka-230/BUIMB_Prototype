import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import Home from "./pages/Home";
import About from "./pages/About";
import Services from "./pages/Services";
import AppDevelopment from "./pages/AppDevelopment";
import UIUXDesign from "./pages/UIUXDesign";
import WebDevelopment from "./pages/WebDevelopment";
import SocialMediaMarketing from "./pages/SocialMediaMarketing";
import SocialMediaManagement from "./pages/SocialMediaManagement";
import EcommerceServices from "./pages/EcommerceServices";
import EcommerceMarketplace from "./pages/EcommerceMarketplace";
import PPCAdvertising from "./pages/PPCAdvertising";
import SEOServices from "./pages/SEOServices";
import AEOServices from "./pages/AEOServices";
import VideoMarketing from "./pages/VideoMarketing";
import Pricing2999 from "./pages/Pricing2999";

// Scroll to top on route change, handle hash scrolling
function ScrollToTop() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (hash) {
      // Small delay to ensure DOM is ready
      setTimeout(() => {
        const el = document.querySelector(hash);
        if (el) {
          el.scrollIntoView({ behavior: "smooth" });
        }
      }, 100);
    } else {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  }, [pathname, hash]);

  return null;
}

function App() {
  return (
    <Router>
      <ScrollToTop />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/services" element={<Services />} />
        <Route path="/services/web" element={<AppDevelopment />} />
        <Route path="/services/ui-ux" element={<UIUXDesign />} />
        <Route path="/services/website" element={<WebDevelopment />} />
        <Route path="/services/social-media" element={<SocialMediaMarketing />} />
        <Route path="/services/social-media-management" element={<SocialMediaManagement />} />
        <Route path="/services/ecommerce" element={<EcommerceServices />} />
        <Route path="/services/ecommerce-marketplace" element={<EcommerceMarketplace />} />
        <Route path="/services/ppc" element={<PPCAdvertising />} />
        <Route path="/services/seo" element={<SEOServices />} />
        <Route path="/services/aeo" element={<AEOServices />} />
        <Route path="/services/video-marketing" element={<VideoMarketing />} />
        <Route path="/pricing/2999" element={<Pricing2999 />} />
        <Route path="/about" element={<About />} />
      </Routes>
    </Router>
  );
}

export default App;
