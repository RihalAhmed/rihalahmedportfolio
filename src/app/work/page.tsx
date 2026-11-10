import type { Metadata } from "next";
import WorkGrid from "@/components/WorkGrid";

export const metadata: Metadata = {
  title: "Selected Work & Case Studies",
  description: "Explore bespoke digital boutiques, SaaS marketing sites, and high-performance web applications built by Rihal Ahmed.",
};

export default function WorkPage() {
  return (
    <div className="pt-28 md:pt-36">
      <WorkGrid showFilters />
    </div>
  );
}

