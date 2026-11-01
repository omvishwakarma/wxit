import { Hero } from "@/components/home/Hero";
import { TrustedBy } from "@/components/home/TrustedBy";
import { TrustSection } from "@/components/home/TrustSection";
import { ServicesSection } from "@/components/home/ServicesSection";
import { DigitalMarketingSection } from "@/components/home/DigitalMarketingSection";
import { MidCTA } from "@/components/home/MidCTA";
import { TechnologiesSection } from "@/components/home/TechnologiesSection";
import { IndustriesSection } from "@/components/home/IndustriesSection";
import { PortfolioSection } from "@/components/home/PortfolioSection";
import { WhyChooseSection } from "@/components/home/WhyChooseSection";
import { ProcessSection } from "@/components/home/ProcessSection";
import { TestimonialsSection } from "@/components/home/TestimonialsSection";
import { CTASection } from "@/components/home/CTASection";

export default function HomePage() {
  return (
    <>
      <Hero />
      <TrustedBy />
      <TrustSection />
      <ServicesSection />
      <DigitalMarketingSection />
      <MidCTA />
      <TechnologiesSection />
      <IndustriesSection />
      <PortfolioSection />
      <MidCTA
        title="Seen something similar to your idea?"
        subtitle="Tell us your goals — we'll map the stack, timeline, and team."
      />
      <WhyChooseSection />
      <ProcessSection />
      <TestimonialsSection />
      <CTASection />
    </>
  );
}
