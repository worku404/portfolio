import { profile } from "@/data/profile";
import { absoluteUrl, siteConfig } from "@/lib/config";
import { getAllEntries } from "@/lib/mdx";

function escapeXml(value: string): string {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&apos;");
}

export async function GET() {
  const blogs = getAllEntries("blogs").map((entry) => ({
    ...entry,
    url: absoluteUrl(`/blogs/${entry.slug}`),
  }));
  const notes = getAllEntries("notes").map((entry) => ({
    ...entry,
    url: absoluteUrl(`/notes/${entry.slug}`),
  }));

  const items = [...blogs, ...notes].sort((a, b) =>
    b.isoDate.localeCompare(a.isoDate)
  );

  const itemsXml = items
    .map(
      (item) => `    <item>
      <title>${escapeXml(item.title)}</title>
      <link>${escapeXml(item.url)}</link>
      <guid isPermaLink="true">${escapeXml(item.url)}</guid>
      <pubDate>${new Date(item.isoDate).toUTCString()}</pubDate>
      <description>${escapeXml(item.summary)}</description>
    </item>`
    )
    .join("\n");

  const rssXml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>${escapeXml(profile.name)}</title>
    <link>${escapeXml(siteConfig.siteUrl)}</link>
    <description>${escapeXml(profile.tagline)}</description>
    <language>en-us</language>
    <atom:link href="${escapeXml(absoluteUrl("/rss.xml"))}" rel="self" type="application/rss+xml"/>
${itemsXml}
  </channel>
</rss>
`;

  return new Response(rssXml, {
    headers: {
      "Content-Type": "application/rss+xml; charset=utf-8",
      "Cache-Control": "public, max-age=3600, s-maxage=3600",
    },
  });
}
