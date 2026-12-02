import Image from "next/image";
import { getImageDimensions } from "@/data/image-dimensions";

export interface StudyVerseFeature {
  /** Dark-theme screenshot path (default shown in dark mode) */
  readonly darkSrc: string;
  /** Light-theme screenshot path (shown in light mode) */
  readonly lightSrc: string;
  readonly alt: string;
  /** Bold heading label above the description */
  readonly label: string;
  /** 1–2 sentence description of this feature */
  readonly description: string;
  /** Optional list of mobile screenshot pairs to append beneath the desktop shot */
  readonly mobileSrc?: string;
  readonly mobileLightSrc?: string;
  readonly mobileAlt?: string;
}

interface StudyVerseGalleryProps {
  readonly features: readonly StudyVerseFeature[];
}

function FeatureBlock({
  feature,
  index,
}: {
  feature: StudyVerseFeature;
  index: number;
}) {
  const { width: dw, height: dh } = getImageDimensions(feature.darkSrc);
  const isReversed = index % 2 === 1;
  const isPortraitPrimary = dw < dh;

  const hasMobile =
    feature.mobileSrc !== undefined && feature.mobileLightSrc !== undefined;
  const { width: mw, height: mh } = hasMobile
    ? getImageDimensions(feature.mobileSrc!)
    : { width: 0, height: 0 };

  const primarySizes = isPortraitPrimary
    ? "(max-width: 759px) 240px, 280px"
    : "(max-width: 759px) calc(100vw - 2.5rem), (max-width: 1148px) 68vw, 780px";
  const secondarySizes = isPortraitPrimary
    ? "(max-width: 759px) 200px, 260px"
    : "(max-width: 759px) 105px, 155px";

  return (
    <div
      className={`sv-feature-block${isReversed ? " sv-feature-block--reversed" : ""}`}
    >
      {/* Text side */}
      <div className="sv-feature-text">
        <span className="sv-feature-label">{feature.label}</span>
        <p className="sv-feature-desc">{feature.description}</p>
      </div>

      {/* Images side */}
      <div
        className={`sv-feature-visuals${isPortraitPrimary ? " sv-feature-visuals--portrait" : ""}`}
      >
        {/* Primary screenshot — theme pair */}
        <figure
          className={`sv-desktop-frame${isPortraitPrimary ? " sv-desktop-frame--portrait" : ""}`}
        >
          <div className="sv-img-wrap">
            {/* dark variant */}
            <Image
              src={feature.darkSrc}
              alt={feature.alt}
              width={dw}
              height={dh}
              sizes={primarySizes}
              className="sv-img sv-img--dark"
            />
            {/* light variant */}
            <Image
              src={feature.lightSrc}
              alt={feature.alt}
              width={dw}
              height={dh}
              sizes={primarySizes}
              className="sv-img sv-img--light"
            />
          </div>
        </figure>

        {/* Secondary / mobile screenshot pair (optional) */}
        {hasMobile && (
          <figure
            className={`sv-mobile-frame${isPortraitPrimary ? " sv-mobile-frame--paired" : ""}`}
          >
            <div className="sv-img-wrap sv-img-wrap--mobile">
              <Image
                src={feature.mobileSrc!}
                alt={feature.mobileAlt ?? `${feature.alt} — mobile`}
                width={mw}
                height={mh}
                sizes={secondarySizes}
                className="sv-img sv-img--dark"
              />
              <Image
                src={feature.mobileLightSrc!}
                alt={feature.mobileAlt ?? `${feature.alt} — mobile`}
                width={mw}
                height={mh}
                sizes={secondarySizes}
                className="sv-img sv-img--light"
              />
            </div>
          </figure>
        )}
      </div>
    </div>
  );
}

/**
 * Editorial feature-block gallery for StudyVerse.
 * Alternates image-left / text-right on desktop. Light/dark screenshot swapping
 * is controlled by the same `html.dark` CSS class used in HomeVisual — zero JS
 * in the render path, no hydration flash.
 */
export function StudyVerseGallery({ features }: StudyVerseGalleryProps) {
  return (
    <div className="sv-gallery">
      {features.map((feature, i) => (
        <FeatureBlock key={feature.darkSrc} feature={feature} index={i} />
      ))}
    </div>
  );
}
