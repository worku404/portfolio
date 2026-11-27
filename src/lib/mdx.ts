import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";

export type WritingCategory = "blogs" | "notes";

export interface WritingFrontmatter {
  readonly title: string;
  readonly date: string;
  readonly isoDate: string;
  readonly summary: string;
  readonly order?: number;
}

export interface WritingEntry extends WritingFrontmatter {
  readonly slug: string;
  readonly category: WritingCategory;
  readonly content: string;
}

const CONTENT_ROOT = path.join(process.cwd(), "content");

function assertNonEmptyString(
  value: unknown,
  field: string,
  filePath: string
): string {
  if (typeof value !== "string" || value.trim().length === 0) {
    throw new Error(
      `Invalid or missing frontmatter field "${field}" in ${filePath}.`
    );
  }
  return value.trim();
}

export function getAllEntries(category: WritingCategory): WritingEntry[] {
  const dir = path.join(CONTENT_ROOT, category);
  if (!fs.existsSync(dir)) {
    throw new Error(`Missing required content directory: ${dir}`);
  }

  const files = fs
    .readdirSync(dir)
    .filter((file) => file.endsWith(".mdx") || file.endsWith(".md"));

  const entries = files.map((fileName) => {
    const filePath = path.join(dir, fileName);
    const raw = fs.readFileSync(filePath, "utf8");
    const parsed = matter(raw);
    const slug = fileName.replace(/\.(mdx|md)$/, "");

    const title = assertNonEmptyString(parsed.data.title, "title", filePath);
    const date = assertNonEmptyString(parsed.data.date, "date", filePath);
    const isoDate = assertNonEmptyString(
      parsed.data.isoDate,
      "isoDate",
      filePath
    );
    const summary = assertNonEmptyString(
      parsed.data.summary,
      "summary",
      filePath
    );
    const order =
      typeof parsed.data.order === "number" ? parsed.data.order : undefined;

    return {
      slug,
      category,
      title,
      date,
      isoDate,
      summary,
      order,
      content: parsed.content,
    };
  });

  if (category === "notes") {
    return entries.sort((a, b) => {
      const orderA = a.order ?? Number.MAX_SAFE_INTEGER;
      const orderB = b.order ?? Number.MAX_SAFE_INTEGER;
      if (orderA !== orderB) {
        return orderA - orderB;
      }
      return b.isoDate.localeCompare(a.isoDate);
    });
  }

  return entries.sort((a, b) => b.isoDate.localeCompare(a.isoDate));
}

export function getEntryBySlug(
  category: WritingCategory,
  slug: string
): WritingEntry | undefined {
  return getAllEntries(category).find((entry) => entry.slug === slug);
}
