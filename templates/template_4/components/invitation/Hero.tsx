import Image from "next/image";
import { copy } from "@/templates/template_4/content/copy";
import { invitation } from "@/templates/template_4/content/invitation";
import { ArchWindow } from "@/templates/template_4/components/ornaments/Arch";
import { Divider, Quatrefoil } from "@/templates/template_4/components/ornaments/Divider";
import { ChevronIcon } from "@/templates/template_4/components/ornaments/icons";
import { Rosette } from "@/templates/template_4/components/ornaments/Rosette";
import { rv } from "@/templates/template_4/lib/reveal";
import { GuestName } from "./GuestName";

const PHOTO_WINDOW = { ratio: 1.34, radius: 0.74 };
const dateSide = "flex items-center justify-center font-display text-[11px] font-semibold uppercase tracking-[0.24em] text-ink";

/** The opening card: the couple in a chapel window, their names and families, the date and a reading. */
export function Hero() {
  const { couple, event, heroPhoto, venues, verse } = invitation;
  const t = copy.hero;

  return (
    <section id="home" aria-labelledby="couple-names" className="text-center">
      <div {...rv()}>
        <GuestName prefix={t.dear} className="mb-4 font-script text-[34px] leading-tight text-evergreen" />
        <p className="inline-flex items-center gap-3 font-display text-[11px] font-semibold uppercase tracking-[0.42em] text-gold-deep">
          <Quatrefoil className="size-3.5 text-gold" />
          {t.eyebrow}
          <Quatrefoil className="size-3.5 text-gold" />
        </p>
        <p className="mt-2 text-[18px] italic text-muted">{t.together}</p>
      </div>

      {heroPhoto && (
        <div className="relative mx-auto mt-12 w-[85%]" {...rv(120)}>
          <ArchWindow shape={PHOTO_WINDOW} glassClassName="bg-parchment">
            <Image
              src={heroPhoto.src}
              alt={heroPhoto.alt}
              fill
              priority
              sizes="(max-width: 480px) 76vw, 340px"
              className="object-cover"
            />
          </ArchWindow>
          {/* A rose window set into the arch like a keystone */}
          <span className="absolute left-1/2 top-0 grid -translate-x-1/2 -translate-y-[42%] place-items-center rounded-full bg-ivory p-1.5">
            <Rosette className="size-[4.5rem]" />
          </span>
        </div>
      )}

      <div className="mt-10" {...rv()}>
        <h1 id="couple-names" className="font-display uppercase leading-none text-evergreen">
          <span className="block text-[38px] tracking-[0.14em]">{couple.bride}</span>
          <span className="my-1 block font-script text-[60px] normal-case leading-[0.9] tracking-normal text-gold">&amp;</span>
          <span className="block text-[38px] tracking-[0.14em]">{couple.groom}</span>
        </h1>
        <div className="mt-6 grid grid-cols-[1fr_auto_1fr] items-center gap-4 text-[15.5px] italic leading-snug text-muted">
          <p>{couple.brideParents}</p>
          <span aria-hidden="true" className="h-10 w-px bg-gold/50" />
          <p>{couple.groomParents}</p>
        </div>
      </div>

      <div {...rv()}>
        <p className="mx-auto mt-8 max-w-[19rem] text-[19px] italic leading-relaxed text-ink">{t.request}</p>
        <Divider className="mx-auto mt-6 text-gold" />

        <div className="mt-6 grid grid-cols-[1fr_auto_1fr] items-stretch">
          <p className={dateSide}>{event.weekday}</p>
          <div className="border-x border-gold/50 px-6 py-1">
            <p className="font-display text-[11px] font-semibold uppercase tracking-[0.3em] text-gold-deep">{event.month}</p>
            <p className="font-display text-[54px] leading-[1.05] text-evergreen">{event.day}</p>
            <p className="font-display text-[11px] font-semibold tracking-[0.3em] text-gold-deep">{event.year}</p>
          </div>
          <p className={dateSide}>{event.time}</p>
        </div>

        <p className="mt-6 font-display text-[12px] font-semibold uppercase tracking-[0.26em] text-evergreen">{venues[0].name}</p>
        <p className="mt-0.5 text-[16px] italic text-muted">{venues[0].address}</p>
      </div>

      {verse && (
        <figure className="mx-auto mt-12 max-w-[22rem] border-y border-gold/40 px-2 py-6" {...rv()}>
          <blockquote className="text-[19px] italic leading-relaxed text-evergreen">&ldquo;{verse.text}&rdquo;</blockquote>
          <figcaption className="mt-3 font-display text-[10.5px] font-semibold uppercase tracking-[0.3em] text-gold-deep">
            {verse.reference}
          </figcaption>
        </figure>
      )}

      <a
        href="#story"
        className="mt-10 inline-flex flex-col items-center gap-1 font-display text-[10px] font-semibold uppercase tracking-[0.36em] text-muted"
      >
        {t.scroll}
        <ChevronIcon dir="down" className="scroll-cue size-5 text-gold" />
      </a>
    </section>
  );
}
