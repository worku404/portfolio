import Link from "next/link";
import { PageHeader } from "@/components/PageHeader";

export default function NotFound() {
  return (
    <div className="article-shell">
      <PageHeader />
      <h1 className="font-serif text-2xl font-bold text-[var(--text)]">
        Page not found
      </h1>
      <p className="mt-3 text-[var(--text-muted)]">
        The page you requested does not exist. Return to{" "}
        <Link href="/" className="content-link">
          the homepage
        </Link>{" "}
        or explore{" "}
        <Link href="/projects" className="content-link">
          projects
        </Link>
        .
      </p>
    </div>
  );
}
