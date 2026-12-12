import type { Metadata } from "next";
import JournalFilterList from "@/components/JournalFilterList";
import { getJournalPosts } from "@/lib/journal";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Journal — Notes on Craft, AI & Agency Building",
  description: "Essays and practical breakdowns on building custom websites faster with Antigravity, running an agency, and modern typography.",
};

export default async function JournalPage() {
  const posts = await getJournalPosts();

  return (
    <div className="pt-28 md:pt-36 pb-24 px-6 md:px-12">
      <div className="max-w-content mx-auto">
        <header className="space-y-4 mb-16 max-w-2xl">
          <span className="mono-label text-accent">Journal & Thoughts</span>
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-medium tracking-tight text-text">
            Field Notes on Craft, Code & Business
          </h1>
          <p className="text-text-muted text-base md:text-lg leading-relaxed">
            Unfiltered insights from 5 years of self-taught engineering, running DevGrids agency, and building with Antigravity.
          </p>
        </header>

        <JournalFilterList posts={posts} />
      </div>
    </div>
  );
}
