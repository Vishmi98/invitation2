import Image from "next/image";
import { copy } from "@/templates/template_4/content/copy";
import { invitation } from "@/templates/template_4/content/invitation";
import { ArchWindow } from "@/templates/template_4/components/ornaments/Arch";
import { Quatrefoil } from "@/templates/template_4/components/ornaments/Divider";
import { HeartIcon } from "@/templates/template_4/components/ornaments/icons";
import { cn, rv } from "@/templates/template_4/lib/reveal";
import { SectionHeading } from "./SectionHeading";

const LANCET = { ratio: 1.7, radius: 0.9 };

/** How they met, two photos as a pair of tall windows, then the timeline. */
export function Story() {
  const { text, photos, moments } = invitation.story;
  const t = copy.story;

  return (
    <section id="story" className="mt-24">
      <SectionHeading eyebrow={t.eyebrow} title={t.title} />

      <div className="mt-6 space-y-4 text-center text-[17.5px] leading-relaxed text-muted" {...rv()}>
        {text.map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
      </div>

      {photos.length > 0 && (
        <div className="mx-auto mt-10 grid w-full grid-cols-2 gap-3">
          {photos.slice(0, 2).map((photo, i) => (
            <div key={photo.src} className={cn(i === 1 && "mt-10")} {...rv(i * 120)}>
              <ArchWindow shape={LANCET} glassClassName="bg-parchment">
                <Image src={photo.src} alt={photo.alt} fill sizes="(max-width: 480px) 40vw, 190px" className="object-cover" />
              </ArchWindow>
            </div>
          ))}
        </div>
      )}

      <h3 className="mt-14 text-center font-display text-[13px] font-semibold uppercase tracking-[0.34em] text-evergreen" {...rv()}>
        {t.journey}
      </h3>

      <ol className="relative mt-8 space-y-8 before:absolute before:bottom-5 before:left-[19px] before:top-5 before:w-px before:bg-gold/45">
        {moments.map((moment, i) => {
          const last = i === moments.length - 1;
          return (
            <li key={moment.year} className="relative pl-[3.75rem]" {...rv(60)}>
              <span
                aria-hidden="true"
                className={cn(
                  "absolute left-0 top-0 grid size-10 place-items-center rounded-full border",
                  last ? "border-evergreen bg-evergreen text-gold-light" : "border-gold/60 bg-paper text-gold",
                )}
              >
                {last ? <HeartIcon className="size-[18px]" /> : <Quatrefoil className="size-4" />}
              </span>
              <p className="pt-0.5 font-display text-[12px] font-semibold tracking-[0.32em] text-gold-deep">{moment.year}</p>
              <h4 className="mt-1 font-display text-[17px] uppercase leading-snug tracking-[0.06em] text-evergreen">
                {moment.title}
              </h4>
              <p className="mt-1.5 text-[16.5px] leading-relaxed text-muted">{moment.text}</p>
            </li>
          );
        })}
      </ol>
    </section>
  );
}
