"use client";

import Link from "next/link";
import { useState } from "react";
import { LinkifyText } from "@/components/LinkifyText";
import type { ProjectItem } from "@/data/projects";

interface ProjectsDirectoryProps {
  readonly featured: readonly ProjectItem[];
  readonly extra: readonly ProjectItem[];
}

function ProjectRow({ project }: { readonly project: ProjectItem }) {
  return (
    <article className="border-b border-[var(--border)] py-6 first:border-t">
      <div className="flex flex-col justify-between gap-1 sm:flex-row sm:items-baseline">
        <h2 className="font-serif text-xl font-semibold tracking-tight text-[var(--text)]">
          <Link href={`/projects/${project.slug}`} className="content-link">
            {project.title}
          </Link>
        </h2>
        <span className="font-sans text-xs text-[var(--text-muted)]">
          {project.date}
        </span>
      </div>
      <p className="mt-1 font-sans text-xs text-[var(--text-muted)]">
        {project.subtitle} · {project.role}
      </p>
      <p className="mt-3 text-[15.5px] leading-relaxed text-[var(--text)]">
        <LinkifyText text={project.summary} />
      </p>
      <div className="mt-3.5 flex flex-wrap items-center gap-x-4 gap-y-2 font-sans text-xs">
        <Link
          href={`/projects/${project.slug}`}
          className="content-link inline-flex min-h-8 items-center text-[var(--text)]"
        >
          Case study &amp; architecture
        </Link>
        {project.liveUrl && (
          <a
            href={project.liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="content-link inline-flex min-h-8 items-center text-[var(--text-muted)]"
          >
            Live site
          </a>
        )}
        {project.apkUrl && (
          <a
            href={project.apkUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="content-link inline-flex min-h-8 items-center text-[var(--text-muted)]"
          >
            Android APK
          </a>
        )}
        {project.repoUrl ? (
          <a
            href={project.repoUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="content-link inline-flex min-h-8 items-center text-[var(--text-muted)]"
          >
            GitHub
          </a>
        ) : (
          <span className="text-[var(--text-muted)]">Private repo</span>
        )}
      </div>
    </article>
  );
}

export function ProjectsDirectory({ featured, extra }: ProjectsDirectoryProps) {
  const [showMore, setShowMore] = useState(false);

  return (
    <div>
      <div>
        {featured.map((project) => (
          <ProjectRow key={project.slug} project={project} />
        ))}
      </div>

      {showMore && (
        <div>
          {extra.map((project) => (
            <ProjectRow key={project.slug} project={project} />
          ))}
        </div>
      )}

      {extra.length > 0 && (
        <div className="mt-8">
          <button
            type="button"
            onClick={() => setShowMore((prev) => !prev)}
            aria-expanded={showMore}
            className="action-button inline-flex min-h-10 cursor-pointer items-center rounded border border-[var(--border)] px-4 py-2 font-sans text-xs text-[var(--text)]"
          >
            {showMore
              ? "Show fewer projects"
              : `Show ${extra.length} more projects`}
          </button>
        </div>
      )}
    </div>
  );
}
