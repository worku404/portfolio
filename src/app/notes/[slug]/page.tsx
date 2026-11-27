import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ArticleShell } from "@/components/ArticleShell";
import { MdxRenderer } from "@/components/MdxRenderer";
import { getAllEntries, getEntryBySlug } from "@/lib/mdx";

interface NotePageProps {
  readonly params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return getAllEntries("notes").map((entry) => ({ slug: entry.slug }));
}

export async function generateMetadata({
  params,
}: NotePageProps): Promise<Metadata> {
  const { slug } = await params;
  const note = getEntryBySlug("notes", slug);
  if (!note) {
    return { title: "Note Not Found" };
  }
  return {
    title: note.title,
    description: note.summary,
  };
}

export default async function NoteDetailPage({ params }: NotePageProps) {
  const { slug } = await params;
  const note = getEntryBySlug("notes", slug);

  if (!note) {
    notFound();
  }

  return (
    <ArticleShell title={note.title} date={note.date} isoDate={note.isoDate}>
      <MdxRenderer source={note.content} />
    </ArticleShell>
  );
}
