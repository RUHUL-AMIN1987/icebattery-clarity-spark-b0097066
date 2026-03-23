import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import ServicesSection from "@/components/ServicesSection";
import FleetSection from "@/components/FleetSection";
import ReviewsSection from "@/components/ReviewsSection";
import OffersSection from "@/components/OffersSection";
import BookingSection from "@/components/BookingSection";
import FooterSection from "@/components/FooterSection";
import SchemaMarkup from "@/components/SchemaMarkup";

const Index = () => (
  <div className="min-h-screen">
    <SchemaMarkup />
    <Navbar />
    <HeroSection />
    <ServicesSection />
    <FleetSection />
    <ReviewsSection />
    <OffersSection />
    <BookingSection />
    <FooterSection />
  </div>
);

export default Index;
