import HeroSection from "@/components/sections/HeroSection";
import NavigationFilterSection from "@/components/sections/NavigationFilterSection";
import EmployerSection from "@/components/sections/EmployerSection";
import TaglineSection from "@/components/sections/TaglineSection";
import CategorySection from "@/components/sections/CategorySection";
import ProfessionalSection from "@/components/sections/ProfessionalSection";
import GreenBannerSection from "@/components/sections/GreenBannerSection";
import TestimonialSection from "@/components/sections/TestimonialSection";
import Footer from "@/components/footer/Footer";

export default function Home() {
  return (
    <>
      <div className="hidden md:block">
        <NavigationFilterSection />
      </div>
      <HeroSection />
      <EmployerSection />
      <TaglineSection />
      <CategorySection />
      <ProfessionalSection />
      <GreenBannerSection />
      <TestimonialSection />
      <Footer />
    </>
  );
}
