"use client";

import { X } from "lucide-react";
import Image from "next/image";
import type { CSSProperties } from "react";
import { useEffect, useState } from "react";

export interface PolaroidPhoto {
  readonly src: string;
  readonly alt: string;
  readonly caption: string;
  readonly objectPosition?: string;
}

interface PolaroidGalleryProps {
  readonly photos: readonly PolaroidPhoto[];
}

const TILTS = ["-2.6deg", "1.9deg", "-1.4deg", "2.2deg", "-1.8deg"] as const;

export function PolaroidGallery({ photos }: PolaroidGalleryProps) {
  const [selected, setSelected] = useState<PolaroidPhoto | null>(null);

  useEffect(() => {
    if (!selected) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setSelected(null);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [selected]);

  return (
    <>
      <div className="polaroid-strip-outer">
        <div className="polaroid-strip" role="list">
          {photos.map((photo, index) => {
            const tilt = TILTS[index % TILTS.length];
            const style = { "--polaroid-tilt": tilt } as CSSProperties;
            return (
              <button
                key={photo.src}
                type="button"
                role="listitem"
                onClick={() => setSelected(photo)}
                style={style}
                aria-label={`View ${photo.caption}`}
                className="polaroid-card"
              >
                <div className="polaroid-photo">
                  <Image
                    src={photo.src}
                    alt={photo.alt}
                    fill
                    sizes="(max-width: 768px) 180px, 210px"
                    style={
                      photo.objectPosition
                        ? { objectPosition: photo.objectPosition }
                        : undefined
                    }
                  />
                </div>
                <span className="polaroid-caption">{photo.caption}</span>
              </button>
            );
          })}
        </div>
      </div>

      {selected && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4"
          role="dialog"
          aria-modal="true"
          aria-label={selected.caption}
          onClick={() => setSelected(null)}
        >
          <div
            className="relative max-h-[90vh] w-full max-w-2xl overflow-hidden rounded-md border border-[var(--border)] bg-[#1b1a19] p-3"
            onClick={(event) => event.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setSelected(null)}
              aria-label="Close photo preview"
              className="absolute right-4 top-4 z-10 inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-full bg-black/70 text-white transition-colors hover:bg-black"
            >
              <X className="h-4 w-4" />
            </button>
            <div className="relative aspect-[4/3] w-full overflow-hidden rounded">
              <Image
                src={selected.src}
                alt={selected.alt}
                fill
                sizes="(max-width: 768px) 95vw, 680px"
                className="!m-0 !border-0 object-contain"
              />
            </div>
            <p className="mt-2.5 text-center font-sans text-xs text-[#e2ddd5]">
              {selected.caption}
            </p>
          </div>
        </div>
      )}
    </>
  );
}
