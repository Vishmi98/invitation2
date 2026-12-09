"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import { copy } from "@/templates/template_1/content/copy";
import type { Photo } from "@/templates/template_1/content/invitation";
import { ChevronIcon, CloseIcon } from "@/templates/template_1/components/ornaments/icons";
import { rv } from "@/templates/template_1/lib/reveal";

/** Black-and-white photo mats; tapping one opens a swipeable colour lightbox (native <dialog>). */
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
      <ul className="mx-auto mt-14 flex max-w-4xl flex-wrap justify-center gap-4 sm:gap-6">
        {images.map((photo, i) => (
          <li key={photo.src} className="w-[calc((100%-1rem)/2)] sm:w-[calc((100%-3rem)/3)]" {...rv((i % 3) * 120)}>
            <button
              type="button"
              onClick={() => show(i)}
              className="group block w-full bg-lace p-1.5 shadow-[0_16px_30px_-20px_rgb(61_85_110/0.7)] ring-1 ring-petal-soft/80"
              aria-label={`${copy.gallery.open} ${i + 1}`}
            >
              <span className="relative block aspect-3/4 overflow-hidden">
                <Image
                  src={photo.src}
                  alt={photo.alt}
                  fill
                  sizes="(max-width: 640px) 46vw, 290px"
                  className="object-cover grayscale transition duration-700 group-hover:scale-105 group-hover:grayscale-0"
                />
                <span className="pointer-events-none absolute inset-2 border border-dotted border-white/75" aria-hidden="true" />
              </span>
            </button>
          </li>
        ))}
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
        <div className="mt-4 flex items-center justify-center gap-4 text-paper">
          <button type="button" className="lightbox-btn" onClick={() => go(-1)} aria-label={copy.gallery.prev}>
            <ChevronIcon dir="left" className="size-5" />
          </button>
          <span className="min-w-14 text-center text-sm tracking-[0.3em]">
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
