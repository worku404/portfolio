"use client";

import Image from "next/image";
import { useState } from "react";
import { LinkifyText } from "@/components/LinkifyText";
import type { CertificateItem } from "@/data/certificates";
import { getImageDimensions } from "@/data/image-dimensions";

interface CertificatesDirectoryProps {
  readonly featured: readonly CertificateItem[];
  readonly extra: readonly CertificateItem[];
}

function CertificateEntry({ item }: { readonly item: CertificateItem }) {
  return (
    <article className="border-b border-[var(--border)] py-6 first:border-t">
      <div className="flex flex-col justify-between gap-1 sm:flex-row sm:items-baseline">
        <h2 className="font-serif text-lg font-semibold leading-snug text-[var(--text)]">
          {item.title}
        </h2>
        <span className="font-sans text-xs whitespace-nowrap text-[var(--text-muted)]">
          {item.date}
        </span>
      </div>

      <p className="mt-1 font-sans text-xs text-[var(--text-muted)]">
        {item.issuer}
        {item.duration ? ` · ${item.duration}` : ""}
        {item.isPlaceholder ? " · Swappable placeholder asset" : ""}
      </p>

      <p className="mt-3 text-[15.5px] leading-relaxed text-[var(--text)]">
        <LinkifyText text={item.note} />
      </p>

      {item.learned.length > 0 && (
        <ul className="mt-3 list-disc space-y-1.5 pl-5 text-[14.5px] leading-relaxed text-[var(--text-muted)]">
          {item.learned.map((point) => (
            <li key={point}>
              <LinkifyText text={point} />
            </li>
          ))}
        </ul>
      )}

      {item.badgeImage && (() => {
        const dims = getImageDimensions(item.badgeImage);
        return (
          <div className="mt-4 max-w-xs overflow-hidden rounded-md border border-[var(--border)] bg-[var(--bg-elevated)]">
            <Image
              src={item.badgeImage}
              alt={item.title}
              width={dims.width}
              height={dims.height}
              sizes="(max-width: 640px) 100vw, 320px"
              className="h-auto w-full object-contain"
            />
          </div>
        );
      })()}

      {item.fileUrl && (
        <div className="mt-3 font-sans text-xs">
          <a
            href={item.fileUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="content-link inline-flex min-h-8 items-center text-[var(--text)]"
          >
            View credential PDF
          </a>
        </div>
      )}
    </article>
  );
}

export function CertificatesDirectory({
  featured,
  extra,
}: CertificatesDirectoryProps) {
  const [showMore, setShowMore] = useState(false);

  return (
    <div>
      <div>
        {featured.map((item) => (
          <CertificateEntry key={item.id} item={item} />
        ))}
      </div>

      {showMore && (
        <div>
          {extra.map((item) => (
            <CertificateEntry key={item.id} item={item} />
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
              ? "Hide additional credentials"
              : `Show ${extra.length} more credentials`}
          </button>
        </div>
      )}
    </div>
  );
}
