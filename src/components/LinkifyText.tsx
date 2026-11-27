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
  { label: "48ቱ የሥልጣን ሕጎች", href: "/projects/48-laws-reader" },
  { label: "INSA Summer Camp", href: "/notes/insa-summer-camp" },
];

const ENTITY_REGEX = new RegExp(
  `(${ENTITY_LINKS.map((item) =>
    item.label.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")
  ).join("|")})`,
  "g"
);

export function LinkifyText({ text }: { readonly text: string }): ReactNode {
  const parts = text.split(ENTITY_REGEX);

  return parts.map((part, index) => {
    const match = ENTITY_LINKS.find((item) => item.label === part);
    if (!match) {
      return part;
    }
    return (
      <Link key={`${match.href}-${index}`} href={match.href} className="content-link">
        {part}
      </Link>
    );
  });
}
