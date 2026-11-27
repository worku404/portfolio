export interface SiteConfig {
  readonly siteUrl: string;
}

function readRequiredSiteUrl(): string {
  const raw = process.env.NEXT_PUBLIC_SITE_URL;
  if (typeof raw !== "string" || raw.trim().length === 0) {
    throw new Error(
      "Missing required environment variable NEXT_PUBLIC_SITE_URL. Set it in .env.local or your deployment environment (e.g. https://workuwondoson.vercel.app)."
    );
  }

  const trimmed = raw.trim();
  let parsed: URL;
  try {
    parsed = new URL(trimmed);
  } catch (cause) {
    throw new Error(
      `Invalid NEXT_PUBLIC_SITE_URL value "${trimmed}". Expected a valid http(s) URL.`,
      { cause }
    );
  }

  if (parsed.protocol !== "http:" && parsed.protocol !== "https:") {
    throw new Error(
      `Invalid NEXT_PUBLIC_SITE_URL protocol "${parsed.protocol}". Expected http: or https:.`
    );
  }

  return parsed.toString().replace(/\/$/, "");
}

export const siteConfig: SiteConfig = {
  siteUrl: readRequiredSiteUrl(),
};

export function absoluteUrl(path: string): string {
  const normalizedPath = path.startsWith("/") ? path : `/${path}`;
  return `${siteConfig.siteUrl}${normalizedPath}`;
}
