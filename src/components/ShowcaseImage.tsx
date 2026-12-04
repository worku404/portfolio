import Image from "next/image";
import { getImageDimensions } from "@/data/image-dimensions";

interface ShowcaseImageProps {
  readonly src: string;
  readonly alt: string;
  readonly caption?: string;
  readonly darkSrc?: string;
}

const WIDE_THRESHOLD_PX = 900;
const DESKTOP_SHOWCASE_MAX_PX = 900;
const PORTRAIT_MAX_PX = 420;

/**
 * Renders article images with exact manifest dimensions.
 * Paired theme images share one frame; CSS chooses the variant using html.dark.
 */
export function ShowcaseImage({
  src,
  alt,
  caption,
  darkSrc,
}: ShowcaseImageProps) {
  const { width, height } = getImageDimensions(src);
  const darkDimensions = darkSrc ? getImageDimensions(darkSrc) : null;
  if (
    darkDimensions &&
    (darkDimensions.width !== width || darkDimensions.height !== height)
  ) {
    throw new Error(
      `Theme image dimensions differ for "${src}" and "${darkSrc}".`,
    );
  }

  const isWideLandscape = width >= WIDE_THRESHOLD_PX && width > height;
  const cappedMaxWidth = isWideLandscape
    ? DESKTOP_SHOWCASE_MAX_PX
    : width < height
      ? Math.min(width, PORTRAIT_MAX_PX)
      : width;
  const sizes = isWideLandscape
    ? "(max-width: 899px) calc(100vw - 2.5rem), 900px"
    : `(max-width: 640px) calc(100vw - 2.5rem), ${cappedMaxWidth}px`;

  return (
    <figure
      className={
        isWideLandscape
          ? "article-showcase article-showcase-wide"
          : "article-showcase"
      }
      style={
        isWideLandscape
          ? undefined
          : { maxWidth: `${cappedMaxWidth}px`, marginInline: "auto" }
      }
    >
      <div className="article-showcase-frame">
        {darkSrc ? (
          <>
            <Image
              src={darkSrc}
              alt={alt}
              width={width}
              height={height}
              sizes={sizes}
              className="article-showcase-img article-theme-image article-theme-image--dark"
            />
            <Image
              src={src}
              alt={alt}
              width={width}
              height={height}
              sizes={sizes}
              className="article-showcase-img article-theme-image article-theme-image--light"
            />
          </>
        ) : (
          <Image
            src={src}
            alt={alt}
            width={width}
            height={height}
            sizes={sizes}
            className="article-showcase-img"
          />
        )}
      </div>
      {caption && (
        <figcaption className="article-showcase-caption">{caption}</figcaption>
      )}
    </figure>
  );
}
