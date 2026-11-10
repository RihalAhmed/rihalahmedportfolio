import Hero from "@/components/Hero";
import IntroStatement from "@/components/IntroStatement";
import WorkGrid from "@/components/WorkGrid";
import ArchedCarousel from "@/components/ArchedCarousel";
import ServicesSection from "@/components/ServicesSection";
import TestimonialsSection from "@/components/TestimonialsSection";
import JournalPreview from "@/components/JournalPreview";
import LivePlayground from "@/components/LivePlayground";

export default function HomePage() {
  return (
    <>
      {/* 1. Hero Signature Section */}
      <Hero />

      {/* 2. Intro Statement & Stats */}
      <IntroStatement />

      {/* 3. Work Grid (First card spans 2 columns) */}
      <WorkGrid limit={5} />

      {/* 4. Arched Image Carousel CTA */}
      <ArchedCarousel />

      {/* 5. Services & Retainers (Middle is featured orange card) */}
      <ServicesSection />

      {/* 6. Testimonials (3-up grid) */}
      <TestimonialsSection />

      {/* 7. Live Interactive Token Playground */}
      <LivePlayground />

      {/* 8. Studio Journal Preview */}
      <JournalPreview />
    </>
  );
}

