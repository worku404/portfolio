import Link from "next/link";
import { ThemeToggle } from "@/components/ThemeToggle";
import { profile } from "@/data/profile";

interface PageHeaderProps {
  readonly backHref?: string;
  readonly backLabel?: string;
}

export function PageHeader({
  backHref = "/",
  backLabel = `@${profile.handle}`,
}: PageHeaderProps) {
  return (
    <header className="mb-10 flex items-center justify-between border-b border-[var(--border)] pb-4 font-sans text-sm">
      <Link
        href={backHref}
        className="nav-link inline-flex min-h-9 items-center gap-1.5 text-[var(--text-muted)]"
      >
        <span aria-hidden="true">←</span>
        <span>{backLabel}</span>
      </Link>
      <div className="flex items-center gap-4">
        <Link
          href="/projects"
          className="nav-link text-[var(--text-muted)]"
        >
          Projects
        </Link>
        <Link
          href="/certificates"
          className="nav-link text-[var(--text-muted)]"
        >
          Certificates
        </Link>
        <ThemeToggle />
      </div>
    </header>
  );
}
