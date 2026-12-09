import Image from "next/image";
import { copy } from "@/templates/template_3/content/copy";
import { invitation } from "@/templates/template_3/content/invitation";
import { Frame } from "@/templates/template_3/components/ornaments/Frame";
import { rv } from "@/templates/template_3/lib/reveal";
import { SectionTitle } from "./SectionTitle";

/** One framed card per moment, side by side; the guest swipes through them. */
export function Story() {
  const { moments } = invitation.story;
  const t = copy.story;

  return (
    <section id="story" className="mt-24">
      <SectionTitle script={t.script} title={t.title} intro={t.intro} />

      <div className="-mx-5 mt-8" {...rv(80)}>
        <div
          role="region"
          aria-label={t.region}
          tabIndex={0}
          className="no-scrollbar flex snap-x snap-mandatory gap-4 overflow-x-auto px-[12%] py-3 focus-visible:-outline-offset-2"
        >
          {moments.map((moment, i) => (
            <article key={moment.year} className="w-[76%] shrink-0 snap-center">
              <Frame className="h-full bg-paper/85" innerClassName="flex flex-col items-center px-5 pb-6 pt-7 text-center">
                <div className="relative size-28 overflow-hidden rounded-full bg-linen ring-1 ring-silver ring-offset-4 ring-offset-paper">
                  <Image src={moment.photo.src} alt={moment.photo.alt} fill sizes="112px" className="object-cover" />
                </div>
                <p className="mt-6 bg-navy px-3 py-1 font-label text-[10.5px] tracking-[0.3em] text-paper">{moment.year}</p>
                <h3 className="mt-4 font-display text-[23px] uppercase leading-tight tracking-[0.08em] text-navy">
                  {moment.title}
                </h3>
                <p className="mt-2 text-[16.5px] leading-relaxed text-dove">{moment.text}</p>
                <p aria-hidden="true" className="mt-auto pt-5 font-label text-[10px] tracking-[0.3em] text-silver-deep">
                  {i + 1} / {moments.length}
                </p>
              </Frame>
            </article>
          ))}
        </div>
        <p aria-hidden="true" className="mt-3 text-center font-label text-[10px] uppercase tracking-[0.3em] text-silver-deep">
          {t.swipe} →
        </p>
      </div>
    </section>
  );
}
