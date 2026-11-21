import Hero from "@/components/Hero";
import IntroStatement from "@/components/IntroStatement";
import WorkGrid from "@/components/WorkGrid";
import ArchedCarousel from "@/components/ArchedCarousel";
import TestimonialsSection from "@/components/TestimonialsSection";
import JournalPreview from "@/components/JournalPreview";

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

      {/* 5. Testimonials (3-up grid) */}
      <TestimonialsSection />

      {/* 6. Studio Journal Preview */}
      <JournalPreview />
    </>
  );
}
