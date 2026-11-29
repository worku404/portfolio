import { Analytics } from "@vercel/analytics/next";
import type { Metadata, Viewport } from "next";
import { Caveat, Inter, JetBrains_Mono, Newsreader } from "next/font/google";
import type { ReactNode } from "react";
import { ThemeProvider } from "@/components/ThemeProvider";
import { profile } from "@/data/profile";
import { absoluteUrl, siteConfig } from "@/lib/config";
import "./globals.css";

const newsreader = Newsreader({
  subsets: ["latin"],
  variable: "--font-serif",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
});

const caveat = Caveat({
  subsets: ["latin"],
  variable: "--font-handwriting",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.siteUrl),
  title: {
    default: profile.name,
    template: `%s · ${profile.name}`,
  },
  description: profile.tagline,
  alternates: {
    canonical: "/",
    types: {
      "application/rss+xml": [
        { url: "/rss.xml", title: `${profile.name} RSS Feed` },
      ],
    },
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: siteConfig.siteUrl,
    title: profile.name,
    description: profile.tagline,
    siteName: profile.name,
    images: [
      {
        url: absoluteUrl(profile.avatar),
        width: 800,
        height: 1000,
        alt: profile.name,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: profile.name,
    description: profile.tagline,
    creator: "@WWondoson",
    images: [absoluteUrl(profile.avatar)],
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
    { media: "(prefers-color-scheme: dark)", color: "#1b1a19" },
  ],
};

export default function RootLayout({
  children,
}: {
  readonly children: ReactNode;
}) {
  const personJsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: profile.name,
    url: siteConfig.siteUrl,
    image: absoluteUrl(profile.avatar),
    description: profile.tagline,
    jobTitle: profile.role,
    alumniOf: {
      "@type": "CollegeOrUniversity",
      name: profile.university,
    },
    sameAs: [
      profile.links.x,
      profile.links.github,
      profile.links.linkedin,
      profile.links.telegramChannel,
    ],
  };

  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${newsreader.variable} ${inter.variable} ${jetbrainsMono.variable} ${caveat.variable}`}
    >
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
        />
      </head>
      <body className="antialiased">
        <ThemeProvider>
          <main className="site-shell">
            <article className="content-frame">{children}</article>
          </main>
        </ThemeProvider>
        <Analytics />
      </body>
    </html>
  );
}
