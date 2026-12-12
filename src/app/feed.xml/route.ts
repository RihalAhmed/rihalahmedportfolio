import { NextResponse } from "next/server";
import { getJournalPosts } from "@/lib/journal";

export const dynamic = "force-dynamic";

export async function GET() {
  const baseUrl = "https://rihal.design";
  const journalData = await getJournalPosts();

  const rss = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>Rihal Ahmed — Journal</title>
    <link>${baseUrl}/journal</link>
    <description>Field notes on building custom sites with Antigravity, running DevGrids agency, and modern typography.</description>
    <language>en-US</language>
    <atom:link href="${baseUrl}/feed.xml" rel="self" type="application/rss+xml"/>
    ${journalData
      .map(
        (post) => `
    <item>
      <title><![CDATA[${post.title}]]></title>
      <link>${baseUrl}/journal/${post.slug}</link>
      <guid isPermaLink="true">${baseUrl}/journal/${post.slug}</guid>
      <pubDate>${new Date(post.date).toUTCString()}</pubDate>
      <description><![CDATA[${post.excerpt}]]></description>
    </item>`
      )
      .join("")}
  </channel>
</rss>`;

  return new NextResponse(rss, {
    headers: {
      "Content-Type": "application/xml; charset=utf-8",
    },
  });
}
