import Navigation from "@/components/navigation";
import HeroSection from "@/components/hero-section";
import FeaturedCollection from "@/components/featured-collection";
import BrandStory from "@/components/brand-story";
import Craftsmanship from "@/components/craftsmanship";
import MaterialsSourcing from "@/components/materials-sourcing";
import InventoryGallery from "@/components/inventory-gallery";
import Footer from "@/components/footer";

export default function Home() {
  return (
    <div className="min-h-screen" data-testid="home-page">
      <Navigation />
      <HeroSection />
      <FeaturedCollection />
      <BrandStory />
      <Craftsmanship />
      <MaterialsSourcing />
      <InventoryGallery />
      <Footer />
    </div>
  );
}
