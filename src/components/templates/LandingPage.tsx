import CarouselSection from "../organisms/CarouselSection";
import FinalSection from "../organisms/FinalSection";
import Footer from "../organisms/FooterSection";
import HeroSection from "../organisms/HeroSection";
import LocationSection from "../organisms/LocationSection";
import NewOpening from "../organisms/NewsSection";
import PromotionSection from "../organisms/PromotionSection";
import TheRightPlace from "../organisms/TheRightPlaceSection";

export default function LandingPageTemplate() {
  return (
    <main className="flex flex-col w-full">
      {/* Susun balok-balok organism di sini */}
      <HeroSection />
      <NewOpening />
      <TheRightPlace />
      <CarouselSection />
      <LocationSection />
      <PromotionSection />
      <FinalSection />
      <Footer />
      {/* Nanti bisa tambah <Footer /> di sini */}
    </main>
  );
}
