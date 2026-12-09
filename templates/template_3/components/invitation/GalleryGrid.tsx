"use client";

import Image from "next/image";
import { useRef, useState, type CSSProperties } from "react";
import { copy } from "@/templates/template_3/content/copy";
import type { Photo } from "@/templates/template_3/content/invitation";
import { ChevronIcon, CloseIcon } from "@/templates/template_3/components/ornaments/icons";
import { cn, rv } from "@/templates/template_3/lib/reveal";

const TILTS = [-2.5, 2, 1.5, -2, -1.5, 2.5];

/**
 * Polaroid prints, two to a row, each tilted a little and held up by a strip of tape; the right
 * column sits a little lower. Tapping a print opens a swipeable lightbox (native <dialog>).
 */
export function GalleryGrid({ images }: { images: readonly Photo[] }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const pointer = useRef<{ x: number; moved: boolean } | null>(null);
  const [index, setIndex] = useState(0);

  const show = (i: number) => {
    setIndex(i);
    dialog.current?.showModal();
  };
  const close = () => dialog.current?.close();
  const go = (step: number) => setIndex((i) => (i + step + images.length) % images.length);
  const current = images[index];

  return (
    <>
      <ul className="mt-10 grid grid-cols-2 gap-x-4 gap-y-7 px-1 pb-6">
        {images.map((photo, i) => {
          const reveal = rv((i % 2) * 100);
          const tilt = { "--tilt": `${TILTS[i % TILTS.length]}deg` } as CSSProperties;
          return (
            <li
              key={`${photo.src}-${i}`}
              data-reveal=""
              style={{ ...reveal.style, ...tilt }}
              className={cn(i % 2 === 1 && "translate-y-6")}
            >
              <button
                type="button"
                onClick={() => show(i)}
                aria-label={`${copy.gallery.open} ${i + 1}`}
                className="group relative block w-full rotate-(--tilt) bg-white p-2 pb-8 shadow-[0_16px_26px_-16px_rgb(22_31_51/0.45)] ring-1 ring-black/5 transition duration-500 hover:scale-[1.03] hover:rotate-0"
              >
                <span
                  aria-hidden="true"
                  className="absolute -top-2.5 left-1/2 z-10 h-5 w-14 -translate-x-1/2 -rotate-3 bg-silver-light/85 shadow-sm"
                />
                <span className="relative block aspect-4/5 overflow-hidden bg-linen">
                  <Image src={photo.src} alt={photo.alt} fill sizes="(max-width: 480px) 45vw, 220px" className="object-cover" />
                </span>
                <span aria-hidden="true" className="absolute bottom-2 right-3 font-label text-[9.5px] tracking-[0.25em] text-silver-deep">
                  {String(i + 1).padStart(2, "0")}
                </span>
              </button>
            </li>
          );
        })}
      </ul>

      <dialog
        ref={dialog}
        className="lightbox"
        aria-label={copy.gallery.dialog}
        onClick={(e) => {
          if (e.target === dialog.current && !pointer.current?.moved) close();
        }}
        onKeyDown={(e) => {
          if (e.key === "ArrowRight") go(1);
          if (e.key === "ArrowLeft") go(-1);
        }}
        onPointerDown={(e) => (pointer.current = { x: e.clientX, moved: false })}
        onPointerUp={(e) => {
          const start = pointer.current;
          if (!start) return;
          const dx = e.clientX - start.x;
          if (Math.abs(dx) > 40) {
            start.moved = true;
            go(dx < 0 ? 1 : -1);
          }
        }}
      >
        <div className="pointer-events-none relative mx-auto h-[72dvh] w-[88vw] max-w-[520px]">
          <Image
            key={current.src}
            src={current.src}
            alt={current.alt}
            fill
            sizes="(max-width: 600px) 88vw, 520px"
            className="lightbox-image object-contain"
          />
        </div>
        <div className="mt-4 flex items-center justify-center gap-4">
          <button type="button" className="lightbox-btn" onClick={() => go(-1)} aria-label={copy.gallery.prev}>
            <ChevronIcon dir="left" className="size-5" />
          </button>
          <span className="min-w-14 text-center font-label text-xs tracking-[0.3em] text-paper">
            {index + 1} / {images.length}
          </span>
          <button type="button" className="lightbox-btn" onClick={() => go(1)} aria-label={copy.gallery.next}>
            <ChevronIcon dir="right" className="size-5" />
          </button>
        </div>
        <button
          type="button"
          className="lightbox-btn absolute right-4 top-4"
          onClick={close}
          aria-label={copy.gallery.close}
          autoFocus
        >
          <CloseIcon className="size-5" />
        </button>
      </dialog>
    </>
  );
}
