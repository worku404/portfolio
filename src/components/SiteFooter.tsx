import Link from "next/link";
import { profile } from "@/data/profile";

export function SiteFooter() {
  return (
    <footer className="mt-16 border-t border-[var(--border)] pt-6 font-sans text-xs text-[var(--text-muted)]">
      <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
        {profile.socialLinks.map((item) =>
          item.external ? (
            <a
              key={item.label}
              href={item.href}
              target="_blank"
              rel="noopener noreferrer"
              title={item.detail}
              className="content-link py-1"
            >
              {item.label}
            </a>
          ) : (
            <Link
              key={item.label}
              href={item.href}
              title={item.detail}
              className="content-link py-1"
            >
              {item.label}
            </Link>
          )
        )}
      </div>
      <p className="mt-3 text-[11.5px] leading-relaxed text-[var(--text-muted)]">
        {profile.name} · {profile.location} ·{" "}
        <a href={profile.phoneHref} className="content-link">
          {profile.phone}
        </a>
      </p>
    </footer>
  );
}
