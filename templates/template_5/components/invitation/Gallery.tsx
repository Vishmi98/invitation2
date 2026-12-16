"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { copy } from "@/templates/template_5/content/copy";
import type { Photo } from "@/templates/template_5/content/invitation";

export function Gallery({ photos }: { photos: readonly Photo[] }) {
  const [selected, setSelected] = useState<number | null>(null);
  const photo = selected === null ? null : photos[selected];

  useEffect(() => {
    if (selected === null) return;
    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") setSelected(null);
      if (event.key === "ArrowRight") setSelected((index) => (index === null ? null : (index + 1) % photos.length));
      if (event.key === "ArrowLeft") setSelected((index) => (index === null ? null : (index - 1 + photos.length) % photos.length));
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [photos.length, selected]);

  return (
    <>
      <div className="photo-grid mt-8" data-reveal>
        {photos.map((item, index) => (
          <button
            type="button"
            className="photo-tile"
            key={`${item.src}-${index}`}
            onClick={() => setSelected(index)}
            aria-label={`${copy.gallery.open} ${index + 1}: ${item.alt}`}
          >
            <Image
              src={item.src}
              alt={item.alt}
              fill
              sizes="(max-width: 760px) 46vw, 320px"
              className="object-cover transition duration-500 hover:scale-105"
            />
          </button>
        ))}
      </div>

      {photo && (
        <div
          className="photo-viewer"
          role="dialog"
          aria-modal="true"
          aria-label={photo.alt}
          onClick={(event) => {
            if (event.target === event.currentTarget) setSelected(null);
          }}
        >
          <div className="relative h-[75dvh] w-[88vw] max-w-3xl">
            <Image src={photo.src} alt={photo.alt} fill sizes="88vw" className="object-contain" />
          </div>
          <div className="absolute inset-x-4 top-1/2 flex -translate-y-1/2 justify-between">
            <button
              type="button"
              className="grid size-11 place-items-center rounded-full border border-white/40 bg-black/30 text-white"
              onClick={() => setSelected((index) => (index === null ? null : (index - 1 + photos.length) % photos.length))}
              aria-label={copy.gallery.previous}
            >
              <span aria-hidden="true">&larr;</span>
            </button>
            <button
              type="button"
              className="grid size-11 place-items-center rounded-full border border-white/40 bg-black/30 text-white"
              onClick={() => setSelected((index) => (index === null ? null : (index + 1) % photos.length))}
              aria-label={copy.gallery.next}
            >
              <span aria-hidden="true">&rarr;</span>
            </button>
          </div>
          <button
            type="button"
            className="absolute right-4 top-4 border border-white/40 px-4 py-2 font-label text-xs uppercase tracking-widest text-white"
            onClick={() => setSelected(null)}
          >
            {copy.gallery.close}
          </button>
          <p className="absolute bottom-5 left-4 right-4 text-center text-sm italic text-white">{photo.alt}</p>
        </div>
      )}
    </>
  );
}
