import { evaluate } from "@mdx-js/mdx";
import Image from "next/image";
import Link from "next/link";
import { isValidElement, type ReactNode } from "react";
import * as runtime from "react/jsx-runtime";
import remarkGfm from "remark-gfm";
import { codeToHtml } from "shiki";
import { ArchitectureExplorer } from "@/components/InteractiveFlow";
import { MermaidDiagram } from "@/components/MermaidDiagram";
import { PolaroidGallery } from "@/components/PolaroidGallery";
import { ShowcaseImage } from "@/components/ShowcaseImage";

interface ImagePairProps {
  readonly leftSrc: string;
  readonly leftAlt: string;
  readonly leftCaption: string;
  readonly rightSrc: string;
  readonly rightAlt: string;
  readonly rightCaption: string;
}

function ImagePair({
  leftSrc,
  leftAlt,
  leftCaption,
  rightSrc,
  rightAlt,
  rightCaption,
}: ImagePairProps) {
  return (
    <div className="bio-gallery">
      <figure className="bio-gallery-item">
        <div className="bio-gallery-frame">
          <Image
            src={leftSrc}
            alt={leftAlt}
            fill
            sizes="(max-width: 640px) 100vw, 320px"
            className="object-cover"
          />
        </div>
        <figcaption className="bio-gallery-caption">{leftCaption}</figcaption>
      </figure>
      <figure className="bio-gallery-item">
        <div className="bio-gallery-frame">
          <Image
            src={rightSrc}
            alt={rightAlt}
            fill
            sizes="(max-width: 640px) 100vw, 320px"
            className="object-cover"
          />
        </div>
        <figcaption className="bio-gallery-caption">{rightCaption}</figcaption>
      </figure>
    </div>
  );
}

interface YouTubeEmbedProps {
  readonly id: string;
  readonly title: string;
}

export function YouTubeEmbed({ id, title }: YouTubeEmbedProps) {
  return (
    <div className="my-6 overflow-hidden rounded-md border border-[var(--border)] bg-[var(--bg-elevated)]">
      <div className="relative aspect-video w-full">
        <iframe
          src={`https://www.youtube-nocookie.com/embed/${id}`}
          title={title}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
          className="absolute inset-0 h-full w-full border-0"
        />
      </div>
    </div>
  );
}

interface MarginNoteProps {
  readonly index: number;
  readonly children: ReactNode;
}

function MarginNote({ index, children }: MarginNoteProps) {
  return (
    <aside
      aria-label={`Margin note ${index}`}
      className="my-4 rounded border-l-2 border-[var(--border-strong)] bg-[var(--bg-elevated)] px-3.5 py-2.5 font-sans text-xs leading-relaxed text-[var(--text-muted)] xl:float-right xl:-mr-64 xl:ml-6 xl:my-1 xl:w-56 xl:border-l xl:bg-transparent xl:px-3 xl:py-0.5"
    >
      <span className="mr-1.5 font-medium text-[var(--text)]">[{index}]</span>
      {children}
    </aside>
  );
}

interface CalloutProps {
  readonly children: ReactNode;
}

function Callout({ children }: CalloutProps) {
  return (
    <div className="my-5 rounded-md border border-[var(--border)] bg-[var(--bg-elevated)] px-4 py-3 text-[15px] leading-relaxed">
      {children}
    </div>
  );
}

interface CodeBlockProps {
  readonly className?: string;
  readonly children?: ReactNode;
}

async function PreBlock({ children }: { readonly children?: ReactNode }) {
  if (
    children &&
    typeof children === "object" &&
    "props" in children &&
    children.props &&
    typeof children.props === "object"
  ) {
    const codeProps = children.props as CodeBlockProps;
    const rawCode =
      typeof codeProps.children === "string" ? codeProps.children.trimEnd() : "";
    const langMatch = codeProps.className?.match(/language-([\w-]+)/);
    const lang = langMatch ? langMatch[1] : "text";

    if (lang === "mermaid") {
      return <MermaidDiagram source={rawCode} />;
    }

    if (rawCode.length > 0 && lang !== "text") {
      try {
        const html = await codeToHtml(rawCode, {
          lang,
          themes: {
            light: "github-light",
            dark: "vitesse-dark",
          },
        });
        return (
          <div
            className="shiki-block my-5 overflow-x-auto rounded-md border border-[var(--border)] bg-[var(--code-bg)] text-sm [&_pre]:!m-0 [&_pre]:!border-0 [&_pre]:!bg-transparent"
            dangerouslySetInnerHTML={{ __html: html }}
          />
        );
      } catch {
        return <pre>{children}</pre>;
      }
    }
  }

  return <pre>{children}</pre>;
}

interface ThemeShowcaseImageProps {
  readonly lightSrc: string;
  readonly darkSrc: string;
  readonly alt: string;
  readonly caption?: string;
}

function ThemeShowcaseImage({
  lightSrc,
  darkSrc,
  alt,
  caption,
}: ThemeShowcaseImageProps) {
  return (
    <ShowcaseImage
      src={lightSrc}
      darkSrc={darkSrc}
      alt={alt}
      caption={caption}
    />
  );
}

interface MdxImageProps {
  readonly src?: string;
  readonly alt?: string;
  readonly title?: string;
}

function MdxImage({ src, alt, title }: MdxImageProps) {
  if (!src) {
    throw new Error("Markdown image is missing a required src attribute.");
  }
  if (typeof alt !== "string") {
    throw new Error(`Markdown image "${src}" is missing a required alt attribute.`);
  }
  if (!src.startsWith("/")) {
    return (
      <figure className="article-showcase">
        <div className="article-showcase-frame">
          {/* External markdown images bypass the local public/images dimensions manifest. */}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={src} alt={alt} className="article-showcase-img" />
        </div>
        {title && <figcaption className="article-showcase-caption">{title}</figcaption>}
      </figure>
    );
  }
  return <ShowcaseImage src={src} alt={alt} caption={title} />;
}

function isImageElement(node: ReactNode): boolean {
  return isValidElement(node) && node.type === MdxImage;
}

function MdxParagraph({ children }: { readonly children?: ReactNode }) {
  if (isImageElement(children)) {
    return <>{children}</>;
  }
  if (Array.isArray(children) && children.length === 1 && isImageElement(children[0])) {
    return <>{children}</>;
  }
  return <p>{children}</p>;
}

function MdxLink({
  href,
  children,
}: {
  readonly href?: string;
  readonly children?: ReactNode;
}) {
  if (!href) {
    return <span>{children}</span>;
  }
  if (href.startsWith("/")) {
    return <Link href={href}>{children}</Link>;
  }
  return (
    <a href={href} target="_blank" rel="noopener noreferrer">
      {children}
    </a>
  );
}

interface MdxRendererProps {
  readonly source: string;
}

export async function MdxRenderer({ source }: MdxRendererProps) {
  const { default: MDXContent } = await evaluate(source, {
    ...runtime,
    remarkPlugins: [remarkGfm],
  });

  return (
    <div className="article-prose">
      <MDXContent
        components={{
          a: MdxLink,
          img: MdxImage,
          p: MdxParagraph,
          pre: PreBlock,
          ImagePair,
          ThemeShowcaseImage,
          PolaroidGallery,
          YouTubeEmbed,
          MarginNote,
          Callout,
          ArchitectureExplorer,
        }}
      />
    </div>
  );
}
