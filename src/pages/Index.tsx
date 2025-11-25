import Navigation from "@/components/Navigation";
import HeroSection from "@/components/HeroSection";
import CoffeeRitualSection from "@/components/CoffeeRitualSection";
import MenuPreview from "@/components/MenuPreview";
import AmbianceSection from "@/components/AmbianceSection";
import PetFriendlySection from "@/components/PetFriendlySection";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <div className="min-h-screen">
      <Navigation />
      <main>
        <HeroSection />
        <CoffeeRitualSection />
        <MenuPreview />
        <AmbianceSection />
        <PetFriendlySection />
      </main>
      <Footer />
    </div>
  );
};

export default Index;
