import Hero from "@/components/Hero";
import IntroStatement from "@/components/IntroStatement";
import AgenciesSection from "@/components/AgenciesSection";
import ProsflowSection from "@/components/ProsflowSection";
import ArchedCarousel from "@/components/ArchedCarousel";
import TestimonialsSection from "@/components/TestimonialsSection";
import SocialWorksSection from "@/components/SocialWorksSection";
import JournalPreview from "@/components/JournalPreview";
import { getJournalPosts } from "@/lib/journal";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  const posts = await getJournalPosts();

  return (
    <>
      {/* 1. Hero Signature Section */}
      <Hero />

      {/* 2. Intro Statement & Stats */}
      <IntroStatement />

      {/* 3. Founder Agencies Section */}
      <AgenciesSection />

      {/* 4. Prosflow SaaS Interactive Showcase */}
      <ProsflowSection />

      {/* 5. Visual Gallery & Conference Video + CTA */}
      <ArchedCarousel />

      {/* 6. Testimonials (3-up grid) */}
      <TestimonialsSection />

      {/* 7. Volunteering & Social Works */}
      <SocialWorksSection />

      {/* 8. Studio Journal Preview */}
      <JournalPreview posts={posts} />
    </>
  );
}
