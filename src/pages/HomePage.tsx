import { HeroSection } from "../components/home/HeroSection";
import { PropertySearchSection } from "../components/home/PropertySearchSection";
import { FeaturedPropertiesSection } from "../components/home/FeaturedPropertiesSection";
import { WhyChooseUsSection } from "../components/home/WhyChooseUsSection";
import { TestimonialsSection } from "../components/home/TestimonialsSection";
import { FaqSection } from "../components/home/FaqSection";
import { ContactBannerSection } from "../components/home/ContactBannerSection";

export function HomePage() {
  return (
    <div className="space-y-16 md:space-y-20">
      <HeroSection />
      <PropertySearchSection />
      <FeaturedPropertiesSection />
      <WhyChooseUsSection />
      <TestimonialsSection />
      <FaqSection />
      <ContactBannerSection />
    </div>
  );
}
