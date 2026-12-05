# Worku Wondoson — Portfolio & Technical Blog

Minimalist editorial portfolio and Git-backed MDX blog built with **Next.js (App Router)**, **TypeScript**, and **Tailwind CSS**.

## Environment Setup

`NEXT_PUBLIC_SITE_URL` is strictly required at build and runtime (`src/lib/config.ts` fails loudly if omitted or invalid).

```bash
cp .env.example .env.local
```

Set `NEXT_PUBLIC_SITE_URL` in `.env.local` (and in Vercel Project Settings -> Environment Variables):

```env
NEXT_PUBLIC_SITE_URL=https://workuwondoson.vercel.app
```

## Local Development & Verification

```bash
npm install
npm run dev
npm run typecheck
npm run build
```

## Adding New Notes or Blog Posts (Via Git)

1. Add a new `.mdx` file inside `content/blogs/` (for dated posts) or `content/notes/` (for evergreen notes).
2. Include the required frontmatter fields:

```mdx
---
title: "Post Title"
date: "December 2026"
isoDate: "2026-12-01"
summary: "One-sentence description used for metadata and RSS."
---
```

3. Commit and push (`git push`)—Vercel rebuilds and updates `/`, `/blogs/[slug]`, `/notes/[slug]`, `/rss.xml`, and `/sitemap.xml` automatically.

### Mermaid diagrams in blog posts

Use a fenced `mermaid` block in an `.mdx` post. The diagram is rendered in the browser and follows the site's light or dark theme:

```mermaid
flowchart TD
  A[Visitor] --> B[Portfolio]
  B --> C[Blog post]
```

Mermaid requires Node.js 22.12 or newer.

## Swappable Placeholder Images

Replace these files directly (keeping the exact filenames) whenever you want to swap in updated images:

- `public/images/certificates/gpa-certificate.svg`
- `public/images/placeholders/early-tinkering.svg`
- `public/images/placeholders/highschool-study.svg`
