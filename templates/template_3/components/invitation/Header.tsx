"use client";

import { useRef, type MouseEvent } from "react";
import { copy } from "@/templates/template_3/content/copy";
import { invitation } from "@/templates/template_3/content/invitation";
import { CloseIcon, MenuIcon } from "@/templates/template_3/components/ornaments/icons";
import { Rule } from "@/templates/template_3/components/ornaments/Rule";
import { Monogram } from "./Monogram";
import { MusicButton } from "./MusicButton";

const SECTIONS = [
  { id: "home", label: copy.nav.home },
  { id: "countdown", label: copy.nav.countdown },
  { id: "story", label: copy.nav.story },
  { id: "details", label: copy.nav.details },
  { id: "gallery", label: copy.nav.gallery },
  { id: "location", label: copy.nav.location },
  { id: "rsvp", label: copy.nav.rsvp },
];
const NUMERALS = ["I", "II", "III", "IV", "V", "VI", "VII"];

/**
 * Slim frosted header: the monogram on the left, music and menu on the right.
 * The menu is a full-screen midnight sheet listing the sections with roman numerals.
 */
export function Header() {
  const menu = useRef<HTMLDialogElement>(null);
  const { couple, event, audio } = invitation;

  function goTo(e: MouseEvent<HTMLAnchorElement>, id: string) {
    e.preventDefault();
    menu.current?.close();
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    document.getElementById(id)?.scrollIntoView({ behavior: reduced ? "auto" : "smooth" });
    history.replaceState(null, "", `#${id}`);
  }

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-40 border-b border-silver/50 bg-pearl/80 backdrop-blur-md">
        <div className="mx-auto flex h-14 max-w-[480px] items-center justify-between px-5">
          <a href="#home" aria-label={`${couple.bride} & ${couple.groom}`} className="rounded-sm">
            <Monogram className="text-[22px] text-navy" />
          </a>
          <div className="flex items-center gap-2">
            {audio.music && <MusicButton src={audio.music} />}
            <button
              type="button"
              onClick={() => menu.current?.showModal()}
              aria-label={copy.menu.open}
              aria-haspopup="dialog"
              className="grid size-10 place-items-center rounded-full bg-navy text-paper transition hover:bg-navy-deep"
            >
              <MenuIcon className="size-5" />
            </button>
          </div>
        </div>
      </header>

      <dialog ref={menu} className="menu-sheet navy-panel overflow-y-auto" aria-label={copy.menu.label}>
        <div className="relative mx-auto my-auto flex w-full max-w-[480px] flex-col items-center px-8 py-16 text-center">
          <button
            type="button"
            onClick={() => menu.current?.close()}
            aria-label={copy.menu.close}
            autoFocus
            className="absolute right-5 top-4 grid size-10 place-items-center rounded-full border border-white/40 text-paper transition hover:bg-white/10"
          >
            <CloseIcon className="size-5" />
          </button>

          <Monogram className="text-[34px] text-paper" />
          <Rule light className="mt-5" />

          <nav aria-label={copy.menu.label} className="mt-10">
            <ol className="space-y-5 text-left">
              {SECTIONS.map(({ id, label }, i) => (
                <li key={id}>
                  <a href={`#${id}`} onClick={(e) => goTo(e, id)} className="group flex items-baseline gap-5">
                    <span className="w-8 text-right font-label text-[11px] tracking-[0.2em] text-silver-deep">
                      {NUMERALS[i]}
                    </span>
                    <span className="font-display text-[23px] uppercase tracking-[0.12em] text-paper transition group-hover:text-silver">
                      {label}
                    </span>
                  </a>
                </li>
              ))}
            </ol>
          </nav>

          <p className="mt-12 font-script text-[28px] leading-tight text-silver">{copy.menu.sign}</p>
          <p className="mt-2 font-label text-[11px] tracking-[0.45em] text-silver-deep">{event.shortDate}</p>
        </div>
      </dialog>
    </>
  );
}
