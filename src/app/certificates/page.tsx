import type { Metadata } from "next";
import { CertificatesDirectory } from "@/components/CertificatesDirectory";
import { PageHeader } from "@/components/PageHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { certificates } from "@/data/certificates";
import { profile } from "@/data/profile";

export const metadata: Metadata = {
  title: "Certificates & Awards",
  description: `Verified academic honors, hackathon awards, and engineering credentials earned by ${profile.name}.`,
};

export default function CertificatesPage() {
  const featured = certificates.filter((item) => item.featured);
  const extra = certificates.filter((item) => !item.featured);

  return (
    <div className="article-shell">
      <PageHeader />
      <header className="mb-8">
        <h1 className="font-serif text-[2rem] font-bold tracking-tight text-[var(--text)]">
          Certificates &amp; Awards
        </h1>
        <p className="mt-2 text-[16px] leading-relaxed text-[var(--text-muted)]">
          Selected credentials with context on how each was earned and what I
          applied directly in real engineering projects.
        </p>
      </header>

      <CertificatesDirectory featured={featured} extra={extra} />
      <SiteFooter />
    </div>
  );
}
