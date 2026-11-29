import Image from "next/image";
import { getImageDimensions } from "@/data/image-dimensions";

interface ShowcaseImageProps {
  readonly src: string;
  readonly alt: string;
  readonly caption?: string;
}

const WIDE_THRESHOLD_PX = 900;
const DESKTOP_SHOWCASE_MAX_PX = 900;
const PORTRAIT_MAX_PX = 420;

/**
 * Renders UI and article screenshots using exact manifest dimensions.
 * Wide landscape demos expand beyond the 660px reading column on desktop
 * and stay 100% edge-to-edge on mobile, avoiding stretched portrait shots.
 */
export function ShowcaseImage({ src, alt, caption }: ShowcaseImageProps) {
  const { width, height } = getImageDimensions(src);
  const isWideLandscape = width >= WIDE_THRESHOLD_PX && width > height;
  const cappedMaxWidth = isWideLandscape
    ? DESKTOP_SHOWCASE_MAX_PX
    : width < height
      ? Math.min(width, PORTRAIT_MAX_PX)
      : width;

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
        <Image
          src={src}
          alt={alt}
          width={width}
          height={height}
          sizes={
            isWideLandscape
              ? "(max-width: 899px) calc(100vw - 2.5rem), 900px"
              : `(max-width: 640px) calc(100vw - 2.5rem), ${cappedMaxWidth}px`
          }
          className="article-showcase-img"
        />
      </div>
      {caption && (
        <figcaption className="article-showcase-caption">{caption}</figcaption>
      )}
    </figure>
  );
}
