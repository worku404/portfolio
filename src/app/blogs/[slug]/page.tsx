import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ArticleShell } from "@/components/ArticleShell";
import { MdxRenderer } from "@/components/MdxRenderer";
import { getAllEntries, getEntryBySlug } from "@/lib/mdx";

interface BlogPageProps {
  readonly params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return getAllEntries("blogs").map((entry) => ({ slug: entry.slug }));
}

export async function generateMetadata({
  params,
}: BlogPageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = getEntryBySlug("blogs", slug);
  if (!post) {
    return { title: "Post Not Found" };
  }
  return {
    title: post.title,
    description: post.summary,
    openGraph: {
      type: "article",
      title: post.title,
      description: post.summary,
      publishedTime: post.isoDate,
    },
  };
}

export default async function BlogDetailPage({ params }: BlogPageProps) {
  const { slug } = await params;
  const post = getEntryBySlug("blogs", slug);

  if (!post) {
    notFound();
  }

  return (
    <ArticleShell title={post.title} date={post.date} isoDate={post.isoDate}>
      <MdxRenderer source={post.content} />
    </ArticleShell>
  );
}
