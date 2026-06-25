"use client";

import { useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

interface MediaItem {
  url: string;
  isVideo: boolean;
}

interface NewsMediaCarouselProps {
  media: MediaItem[];
  alt: string;
  aspect?: string; // e.g. "aspect-video" or "aspect-[4/3]"
}

export default function NewsMediaCarousel({
  media,
  alt,
  aspect = "aspect-video",
}: NewsMediaCarouselProps) {
  const [current, setCurrent] = useState(0);

  if (!media || media.length === 0) {
    return (
      <div className={`${aspect} w-full bg-slate-100 flex items-center justify-center rounded-t-2xl`}>
        <span className="text-slate-400 text-xs tracking-wider">SIN IMAGEN</span>
      </div>
    );
  }

  const currentItem = media[current];
  const total = media.length;

  // Use functional updates to avoid stale closures
  const goTo = (index: number) => {
    setCurrent((c) => (index + total) % total);
  };

  const prev = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.stopPropagation();
    setCurrent((c) => (c - 1 + total) % total);
  };

  const next = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.stopPropagation();
    setCurrent((c) => (c + 1) % total);
  };

  return (
    <div className={`relative ${aspect} w-full overflow-hidden rounded-t-2xl bg-slate-100 group`}>
      {/* Media Content */}
      <div className="relative w-full h-full">
        {currentItem.isVideo ? (
          <video
            key={current}
            src={currentItem.url}
            controls
            className="absolute inset-0 w-full h-full object-cover"
          />
        ) : (
          <img
            key={current}
            src={currentItem.url}
            alt={`${alt} - ${current + 1}`}
            className="absolute inset-0 w-full h-full object-cover transition-opacity duration-300"
          />
        )}
      </div>

      {/* Navigation Arrows - Much more polished */}
      {total > 1 && (
        <>
          <button
            type="button"
            onClick={prev}
            className="absolute left-2.5 top-1/2 -translate-y-1/2 z-30 flex h-10 w-10 items-center justify-center rounded-full bg-white/95 text-slate-700 shadow-lg backdrop-blur-md transition-all hover:bg-white hover:scale-110 active:scale-95 opacity-95 hover:opacity-100"
            aria-label="Imagen anterior"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>
          <button
            type="button"
            onClick={next}
            className="absolute right-2.5 top-1/2 -translate-y-1/2 z-30 flex h-10 w-10 items-center justify-center rounded-full bg-white/95 text-slate-700 shadow-lg backdrop-blur-md transition-all hover:bg-white hover:scale-110 active:scale-95 opacity-95 hover:opacity-100"
            aria-label="Siguiente imagen"
          >
            <ChevronRight className="h-5 w-5" />
          </button>
        </>
      )}

      {/* Improved Dots Indicators */}
      {total > 1 && (
        <div className="absolute bottom-3 left-1/2 z-30 flex -translate-x-1/2 items-center gap-2 rounded-full bg-black/40 px-3 py-1 backdrop-blur-md">
          {Array.from({ length: total }).map((_, index) => (
            <button
              key={index}
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                goTo(index);
              }}
              className={`transition-all duration-200 rounded-full ${
                index === current
                  ? "h-1.5 w-5 bg-white"
                  : "h-1.5 w-1.5 bg-white/60 hover:bg-white/90"
              }`}
              aria-label={`Ir a imagen ${index + 1}`}
            />
          ))}
        </div>
      )}

      {/* Cleaner counter */}
      {total > 1 && (
        <div className="absolute right-3 top-3 z-30 rounded-full bg-black/55 px-2.5 py-px text-[10px] font-medium text-white tabular-nums backdrop-blur-sm">
          {current + 1} / {total}
        </div>
      )}
    </div>
  );
}
