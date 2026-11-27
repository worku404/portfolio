import type { Metadata } from "next";
import { PageHeader } from "@/components/PageHeader";
import { ProjectsDirectory } from "@/components/ProjectsDirectory";
import { SiteFooter } from "@/components/SiteFooter";
import { profile } from "@/data/profile";
import { projects } from "@/data/projects";

export const metadata: Metadata = {
  title: "Projects",
  description: `Production systems, backend architectures, and AI engineering projects built by ${profile.name}.`,
};

export default function ProjectsPage() {
  const featured = projects.filter((project) => project.featured);
  const extra = projects.filter((project) => !project.featured);

  return (
    <div className="article-shell">
      <PageHeader />
      <header className="mb-8">
        <h1 className="font-serif text-[2rem] font-bold tracking-tight text-[var(--text)]">
          Projects
        </h1>
        <p className="mt-2 text-[16px] leading-relaxed text-[var(--text-muted)]">
          Selected backend, full-stack, and applied AI systems—focused on real
          production constraints, clean API boundaries, and measurable outcomes.
        </p>
      </header>

      <ProjectsDirectory featured={featured} extra={extra} />
      <SiteFooter />
    </div>
  );
}
