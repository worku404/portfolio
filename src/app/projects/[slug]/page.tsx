import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ArticleShell } from "@/components/ArticleShell";
import { LinkifyText } from "@/components/LinkifyText";
import { YouTubeEmbed } from "@/components/MdxRenderer";
import { ShowcaseImage } from "@/components/ShowcaseImage";
import { StudyVerseGallery } from "@/components/StudyVerseGallery";
import { getProjectBySlug, projects } from "@/data/projects";

interface ProjectPageProps {
  readonly params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({
  params,
}: ProjectPageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) {
    return { title: "Project Not Found" };
  }
  return {
    title: project.title,
    description: project.summary,
  };
}

export default async function ProjectDetailPage({ params }: ProjectPageProps) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    notFound();
  }

  return (
    <ArticleShell
      title={project.title}
      date={project.date}
      backHref="/projects"
      backLabel="Projects"
    >
      <div className="article-prose">
        <p className="font-sans text-xs text-[var(--text-muted)]">
          {project.subtitle} · {project.role}
        </p>

        <p>
          <LinkifyText text={project.summary} />
        </p>

        <div className="my-5 flex flex-wrap items-center gap-x-5 gap-y-2 border-y border-[var(--border)] py-3 font-sans text-xs">
          {project.liveUrl && (
            <a href={project.liveUrl} target="_blank" rel="noopener noreferrer">
              Live deployment
            </a>
          )}
          {project.apkUrl && (
            <a href={project.apkUrl} target="_blank" rel="noopener noreferrer">
              Android APK (v0.1.0)
            </a>
          )}
          {project.repoUrl ? (
            <a href={project.repoUrl} target="_blank" rel="noopener noreferrer">
              Source repository
            </a>
          ) : (
            <span className="text-[var(--text-muted)]">
              Repository: Private (proprietary codebase)
            </span>
          )}
        </div>

        {project.youtubeId && (
          <>
            <h2>Walkthrough Demo</h2>
            <YouTubeEmbed
              id={project.youtubeId}
              title={`${project.title} walkthrough video`}
            />
          </>
        )}

        <h2>What I Built</h2>
        <ul>
          {project.highlights.map((item) => (
            <li key={item}>
              <LinkifyText text={item} />
            </li>
          ))}
        </ul>

        <h2>Architecture &amp; Engineering Decisions</h2>
        <ul>
          {project.architectureNotes.map((note) => (
            <li key={note}>
              <LinkifyText text={note} />
            </li>
          ))}
        </ul>

        <h2>Stack</h2>
        <p className="font-sans text-sm text-[var(--text-muted)]">
          {project.stack.join(" · ")}
        </p>

        {project.screenshots.length > 0 && (
          <>
            <h2>Interface &amp; System Views</h2>
            <div>
              {project.screenshots.map((shot) => (
                <ShowcaseImage
                  key={shot.src}
                  src={shot.src}
                  alt={shot.alt}
                  caption={shot.caption}
                />
              ))}
            </div>
          </>
        )}

        {project.studyverseFeatures && project.studyverseFeatures.length > 0 && (
          <>
            <h2>Feature Walkthrough</h2>
            <StudyVerseGallery features={project.studyverseFeatures} />
          </>
        )}
      </div>
    </ArticleShell>
  );
}
