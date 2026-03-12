import Navbar from "./components/Navbar";
import HeroSection from "./components/HeroSection";
import FeaturesSection from "./components/FeaturesSection";
import StatsSection from "./components/StatsSection";
import DashboardSection from "./components/DashboardSection";
import TestimonialSection from "./components/TestimonialSection";
import CTASection from "./components/CTASection";
import FAQSection from "./components/FAQSection";
import Footer from "./components/Footer";

export default function App() {
  return (
    <>
      <Navbar />
      <main>
        <HeroSection />
        <FeaturesSection />
        <StatsSection />
        <DashboardSection />
        <TestimonialSection />
        <CTASection />
        <FAQSection />
      </main>
      <Footer />
    </>
  );
}
