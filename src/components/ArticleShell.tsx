import Image from "next/image";
import type { ReactNode } from "react";
import { PageHeader } from "@/components/PageHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { profile } from "@/data/profile";

interface ArticleShellProps {
  readonly title: string;
  readonly date: string;
  readonly isoDate?: string;
  readonly backHref?: string;
  readonly backLabel?: string;
  readonly children: ReactNode;
}

export function ArticleShell({
  title,
  date,
  isoDate,
  backHref = "/",
  backLabel = `@${profile.handle}`,
  children,
}: ArticleShellProps) {
  return (
    <div className="article-shell">
      <PageHeader backHref={backHref} backLabel={backLabel} />
      <header className="mb-8">
        <h1 className="font-serif text-[1.95rem] font-bold leading-tight tracking-tight text-[var(--text)] sm:text-[2.15rem]">
          {title}
        </h1>
        <div className="mt-3 flex items-center gap-2.5 font-sans text-xs text-[var(--text-muted)]">
          <div className="relative h-5 w-5 overflow-hidden rounded-full border border-[var(--border)]">
            <Image
              src={profile.avatar}
              alt={profile.name}
              fill
              sizes="20px"
              className="object-cover"
            />
          </div>
          <time dateTime={isoDate}>{date}</time>
          <span aria-hidden="true">·</span>
          <span>{profile.name}</span>
        </div>
      </header>
      {children}
      <SiteFooter />
    </div>
  );
}
