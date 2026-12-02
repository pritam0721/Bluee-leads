import type { Metadata } from "next";
import HeroSection from "@/features/marketing/components/hero-section";
import ServicesSection from "@/features/marketing/components/services-section";
import WhyChooseUs from "@/features/marketing/components/why-choose-us";
import SavingsCalculator from "@/features/marketing/components/savings-calculator";
import AboutSection from "@/features/marketing/components/about-section";
import TrustMarquee from "@/features/marketing/components/trust-marquee";
import Testimonials from "@/features/marketing/components/testimonials";
import BlogPreview from "@/features/blogs/components/blog-preview";

export const metadata: Metadata = {
  title: "Bluee Leads Marketing Limited | BPO & Lead Generation UK",
  description:
    "Accelerate your UK business growth with Bluee Leads — expert B2B telemarketing, lead generation, appointment setting and inbound call handling. Save up to 70% vs. in-house. ISO certified. GDPR compliant.",
};

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <ServicesSection />
      <WhyChooseUs />
      <SavingsCalculator />
      <AboutSection />
      <TrustMarquee />
      <Testimonials />
      <BlogPreview />
    </>
  );
}
