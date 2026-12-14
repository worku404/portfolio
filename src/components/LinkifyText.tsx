import Link from "next/link";
import type { ReactNode } from "react";

interface EntityMapping {
  readonly label: string;
  readonly href: string;
}

const ENTITY_LINKS: readonly EntityMapping[] = [
  { label: "StudyVerse's", href: "/projects/studyverse" },
  { label: "StudyVerse", href: "/projects/studyverse" },
  { label: "BunaVision's", href: "/projects/bunavision" },
  { label: "BunaVision", href: "/projects/bunavision" },
  { label: "MedFinder", href: "/projects/medfinder" },
  { label: "My Shop", href: "/projects/my-shop" },
  { label: "Gold Blog", href: "/projects/gold-blog" },
  { label: "W-Mark", href: "/projects/w-mark" },
  { label: "Reading Platform (ንባብ)", href: "/projects/nbab" },
  { label: "INSA Summer Camp", href: "/notes/insa-summer-camp" },
];

const INLINE_CODE_REGEX = /(`[^`]+`)/g;

const ENTITY_REGEX = new RegExp(
  `(${ENTITY_LINKS.map((item) =>
    item.label.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")
  ).join("|")})`,
  "g"
);

function renderEntityLinks(text: string, keyPrefix: string): ReactNode {
  const parts = text.split(ENTITY_REGEX);

  return parts.map((part, index) => {
    const match = ENTITY_LINKS.find((item) => item.label === part);
    if (!match) {
      return part;
    }
    return (
      <Link
        key={`${keyPrefix}-${match.href}-${index}`}
        href={match.href}
        className="content-link"
      >
        {part}
      </Link>
    );
  });
}

export function LinkifyText({ text }: { readonly text: string }): ReactNode {
  const segments = text.split(INLINE_CODE_REGEX);

  return segments.map((segment, index) => {
    if (segment.length >= 2 && segment.startsWith("`") && segment.endsWith("`")) {
      return <code key={`code-${index}`}>{segment.slice(1, -1)}</code>;
    }
    return renderEntityLinks(segment, `seg-${index}`);
  });
}
