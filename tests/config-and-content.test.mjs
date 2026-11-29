import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import test from "node:test";
import { pathToFileURL } from "node:url";

const rootDir = process.cwd();

test("site config throws explicitly when NEXT_PUBLIC_SITE_URL is missing", async () => {
  const prev = process.env.NEXT_PUBLIC_SITE_URL;
  delete process.env.NEXT_PUBLIC_SITE_URL;
  try {
    const modUrl = `${pathToFileURL(path.join(rootDir, "src/lib/config.ts")).href}?t=${Date.now()}-missing`;
    await assert.rejects(import(modUrl), /NEXT_PUBLIC_SITE_URL/);
  } finally {
    if (prev !== undefined) {
      process.env.NEXT_PUBLIC_SITE_URL = prev;
    }
  }
});

test("site config throws explicitly when NEXT_PUBLIC_SITE_URL has invalid protocol", async () => {
  const prev = process.env.NEXT_PUBLIC_SITE_URL;
  process.env.NEXT_PUBLIC_SITE_URL = "ftp://example.com";
  try {
    const modUrl = `${pathToFileURL(path.join(rootDir, "src/lib/config.ts")).href}?t=${Date.now()}-proto`;
    await assert.rejects(import(modUrl), /Invalid NEXT_PUBLIC_SITE_URL protocol/);
  } finally {
    if (prev !== undefined) {
      process.env.NEXT_PUBLIC_SITE_URL = prev;
    } else {
      delete process.env.NEXT_PUBLIC_SITE_URL;
    }
  }
});

test("mdx content loader parses all notes and blogs with valid frontmatter", async () => {
  const { getAllEntries } = await import(
    pathToFileURL(path.join(rootDir, "src/lib/mdx.ts")).href
  );
  const blogs = getAllEntries("blogs");
  const notes = getAllEntries("notes");
  assert.ok(blogs.length >= 3, "Expected at least 3 blog posts");
  assert.ok(notes.length >= 5, "Expected at least 5 notes");
  for (const entry of [...blogs, ...notes]) {
    assert.ok(entry.title.length > 0);
    assert.ok(entry.date.length > 0);
    assert.ok(entry.isoDate.length > 0);
    assert.ok(entry.summary.length > 0);
  }
});

test("mdx content loader fails loudly if frontmatter field is missing", async () => {
  const { getAllEntries } = await import(
    pathToFileURL(path.join(rootDir, "src/lib/mdx.ts")).href
  );
  const tmpFile = path.join(rootDir, "content", "blogs", "__invalid-test__.mdx");
  fs.writeFileSync(tmpFile, "---\ntitle: \"Broken\"\n---\nBody\n", "utf8");
  try {
    assert.throws(() => getAllEntries("blogs"), /Invalid or missing frontmatter field/);
  } finally {
    if (fs.existsSync(tmpFile)) {
      fs.unlinkSync(tmpFile);
    }
  }
});

test("all referenced public media paths exist on disk", async () => {
  const { projects } = await import(
    pathToFileURL(path.join(rootDir, "src/data/projects.ts")).href
  );
  const { certificates } = await import(
    pathToFileURL(path.join(rootDir, "src/data/certificates.ts")).href
  );
  const { profile } = await import(
    pathToFileURL(path.join(rootDir, "src/data/profile.ts")).href
  );
  const { getImageDimensions } = await import(
    pathToFileURL(path.join(rootDir, "src/data/image-dimensions.ts")).href
  );

  const checkPublic = (urlPath) => {
    const rel = urlPath.replace(/^\//, "");
    const abs = path.join(rootDir, "public", rel);
    assert.ok(fs.existsSync(abs), `Missing public asset: ${abs}`);
    if (urlPath.startsWith("/images/")) {
      const dims = getImageDimensions(urlPath);
      assert.ok(dims.width > 0 && dims.height > 0);
    }
  };

  checkPublic(profile.avatar);
  checkPublic(profile.cvUrl);
  checkPublic("/images/home/addis-ababa.webp");
  checkPublic("/images/home/addis-ababa-day.webp");
  for (const project of projects) {
    for (const shot of project.screenshots) {
      checkPublic(shot.src);
    }
  }
  for (const cert of certificates) {
    if (cert.fileUrl) checkPublic(cert.fileUrl);
    if (cert.badgeImage) checkPublic(cert.badgeImage);
  }

  const contentDirs = ["blogs", "notes"];
  for (const dirName of contentDirs) {
    const dirPath = path.join(rootDir, "content", dirName);
    for (const fileName of fs.readdirSync(dirPath)) {
      if (!fileName.endsWith(".mdx") && !fileName.endsWith(".md")) continue;
      const body = fs.readFileSync(path.join(dirPath, fileName), "utf8");
      const matches = body.matchAll(
        /["'](\/images\/[^"']+)["']|\((\/images\/[^)]+)\)/g
      );
      for (const match of matches) {
        const assetPath = match[1] ?? match[2];
        if (assetPath) checkPublic(assetPath);
      }
    }
  }

  const bioSource = fs.readFileSync(
    path.join(rootDir, "src", "components", "BioSection.tsx"),
    "utf8"
  );
  for (const match of bioSource.matchAll(/["'](\/images\/[^"']+)["']/g)) {
    checkPublic(match[1]);
  }
  assert.ok(os.platform().length > 0);
});
