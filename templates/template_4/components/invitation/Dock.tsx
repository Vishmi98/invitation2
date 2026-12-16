"use client";

import { useEffect, useState, type MouseEvent } from "react";
import { copy } from "@/templates/template_4/content/copy";
import { invitation } from "@/templates/template_4/content/invitation";
import {
  ArchIcon,
  CalendarIcon,
  EnvelopeIcon,
  HeartIcon,
  PinIcon,
} from "@/templates/template_4/components/ornaments/icons";
import { cn } from "@/templates/template_4/lib/reveal";
import { MusicButton } from "./MusicButton";

const ITEMS = [
  { id: "home", label: copy.nav.home, Icon: ArchIcon },
  { id: "story", label: copy.nav.story, Icon: HeartIcon },
  { id: "events", label: copy.nav.events, Icon: CalendarIcon },
  { id: "venue", label: copy.nav.venue, Icon: PinIcon },
  { id: "rsvp", label: copy.nav.rsvp, Icon: EnvelopeIcon },
];

/**
 * A floating dock at the bottom of the screen: one link per section, the current one lit, and
 * the music button at the end.
 */
export function Dock() {
  const [active, setActive] = useState(ITEMS[0].id);
  const { music } = invitation.audio;

  useEffect(() => {
    let frame = 0;
    // The current section is the last one whose top has passed 45% of the way down the screen.
    const update = () => {
      frame = 0;
      const line = window.innerHeight * 0.45;
      let current = ITEMS[0].id;
      for (const { id } of ITEMS) {
        const top = document.getElementById(id)?.getBoundingClientRect().top;
        if (top !== undefined && top <= line) current = id;
      }
      setActive(current);
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    schedule();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, []);

  function goTo(e: MouseEvent<HTMLAnchorElement>, id: string) {
    e.preventDefault();
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    document.getElementById(id)?.scrollIntoView({ behavior: reduced ? "auto" : "smooth" });
    history.replaceState(null, "", `#${id}`);
  }

  return (
    <nav
      aria-label={copy.nav.label}
      className="fixed inset-x-0 bottom-0 z-40 px-3 pb-[max(0.75rem,env(safe-area-inset-bottom))]"
    >
      <div className="mx-auto flex max-w-[440px] items-center rounded-[1.6rem] border border-gold/35 bg-paper/85 p-1.5 shadow-[0_18px_40px_-18px_rgb(28_38_30/0.5)] backdrop-blur-md">
        <ul className="flex flex-1 items-center">
          {ITEMS.map(({ id, label, Icon }) => {
            const current = active === id;
            return (
              <li key={id} className="flex-1">
                <a
                  href={`#${id}`}
                  onClick={(e) => goTo(e, id)}
                  aria-current={current ? "location" : undefined}
                  className={cn(
                    "flex flex-col items-center gap-0.5 rounded-[1.1rem] py-1.5 transition",
                    current ? "bg-sage-mist text-evergreen" : "text-muted hover:text-evergreen",
                  )}
                >
                  <Icon className="size-5" />
                  <span className="font-display text-[8.5px] font-semibold uppercase tracking-[0.12em]">{label}</span>
                </a>
              </li>
            );
          })}
        </ul>
        {music && <MusicButton src={music} />}
      </div>
    </nav>
  );
}
