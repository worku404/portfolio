import Image from "next/image";

interface SkylineVariant {
  readonly className: "home-painting-dark" | "home-painting-light";
  readonly src: string;
  readonly alt: string;
}

const SKYLINE_VARIANTS: readonly SkylineVariant[] = [
  {
    className: "home-painting-dark",
    src: "/images/home/addis-ababa.webp",
    alt: "Addis Ababa skyline at sunset",
  },
  {
    className: "home-painting-light",
    src: "/images/home/addis-ababa-day.webp",
    alt: "Addis Ababa skyline during the day",
  },
];

/**
 * Renders theme-matched Addis Ababa skyline images controlled by root `.dark`
 * CSS rules so SSR, theme switching, and initial paint avoid hydration flicker.
 */
export function HomeVisual() {
  return (
    <figure className="home-painting" aria-label="Addis Ababa skyline">
      {SKYLINE_VARIANTS.map((variant) => (
        <Image
          key={variant.src}
          src={variant.src}
          alt={variant.alt}
          width={768}
          height={1376}
          sizes="(min-width: 960px) 500px, 0px"
          className={variant.className}
        />
      ))}
    </figure>
  );
}
