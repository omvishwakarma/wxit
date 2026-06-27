import { Hero } from "@/components/home/Hero";
import { TrustedBy } from "@/components/home/TrustedBy";
import { ServicesSection } from "@/components/home/ServicesSection";
import { StaffAugmentationSection } from "@/components/home/StaffAugmentationSection";
import { AILLMSection } from "@/components/home/AILLMSection";
import { DevelopmentServicesSection } from "@/components/home/DevelopmentServicesSection";
import { ApproachSection } from "@/components/home/ApproachSection";
import { TestimonialsSection } from "@/components/home/TestimonialsSection";
import { CTASection } from "@/components/home/CTASection";

export default function HomePage() {
  return (
    <>
      <Hero />
      <TrustedBy />
      <ServicesSection />
      <StaffAugmentationSection />
      <AILLMSection />
      <DevelopmentServicesSection />
      <ApproachSection />
      <TestimonialsSection />
      <CTASection />
    </>
  );
}
