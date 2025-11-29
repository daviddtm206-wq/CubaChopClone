import { useLocation } from "wouter";
import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import OpportunitiesSection from "@/components/OpportunitiesSection";
import FeaturesSection from "@/components/FeaturesSection";
import ProductTypesSection from "@/components/ProductTypesSection";
import CategoriesSection from "@/components/CategoriesSection";
import TestimonialsSection from "@/components/TestimonialsSection";
import StatsSection from "@/components/StatsSection";
import DemoStoresSection from "@/components/DemoStoresSection";
import FAQSection from "@/components/FAQSection";
import NewsletterSection from "@/components/NewsletterSection";
import CTASection from "@/components/CTASection";
import SocialMediaSection from "@/components/SocialMediaSection";
import Footer from "@/components/Footer";

export default function Home() {
  const [, setLocation] = useLocation();

  const handleNavigation = (section: string) => {
    const element = document.querySelector(section);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  const handleStartClick = () => {
    setLocation("/register");
  };

  const handleContactClick = () => {
    window.open("https://wa.me/5350000000", "_blank");
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar onNavigate={handleNavigation} />
      <main>
        <HeroSection 
          onStartClick={handleStartClick} 
          onContactClick={handleContactClick} 
        />
        <OpportunitiesSection />
        <FeaturesSection />
        <ProductTypesSection />
        <CategoriesSection />
        <StatsSection />
        <TestimonialsSection />
        <DemoStoresSection />
        <FAQSection />
        <SocialMediaSection />
        <CTASection onStartClick={handleStartClick} />
        <NewsletterSection />
      </main>
      <Footer />
    </div>
  );
}
