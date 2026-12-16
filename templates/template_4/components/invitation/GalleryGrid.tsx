"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import { copy } from "@/templates/template_4/content/copy";
import type { Photo } from "@/templates/template_4/content/invitation";
import { ArchWindow } from "@/templates/template_4/components/ornaments/Arch";
import { ChevronIcon, CloseIcon } from "@/templates/template_4/components/ornaments/icons";
import { rv } from "@/templates/template_4/lib/reveal";

const WINDOW = { ratio: 1.38, radius: 0.76 };

/**
 * A row of chapel windows, two to a row, each holding a photo. Tapping one opens a swipeable
 * lightbox (native <dialog>).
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
      <ul className="mt-10 grid grid-cols-2 gap-x-3 gap-y-5">
        {images.map((photo, i) => (
          <li key={`${photo.src}-${i}`} {...rv((i % 2) * 100)}>
            <button
              type="button"
              onClick={() => show(i)}
              aria-label={`${copy.gallery.open} ${i + 1}`}
              className="group block w-full transition duration-500 hover:-translate-y-1"
            >
              <ArchWindow shape={WINDOW} glassClassName="bg-parchment">
                <Image
                  src={photo.src}
                  alt={photo.alt}
                  fill
                  sizes="(max-width: 480px) 44vw, 210px"
                  className="object-cover transition duration-700 group-hover:scale-105"
                />
              </ArchWindow>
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
        <div className="mt-4 flex items-center justify-center gap-4">
          <button type="button" className="lightbox-btn" onClick={() => go(-1)} aria-label={copy.gallery.prev}>
            <ChevronIcon dir="left" className="size-5" />
          </button>
          <span className="min-w-14 text-center font-display text-xs tracking-[0.3em] text-ivory">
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
