import Image from "next/image";
import { copy } from "@/templates/template_3/content/copy";
import { invitation } from "@/templates/template_3/content/invitation";
import { Frame } from "@/templates/template_3/components/ornaments/Frame";
import { Rule } from "@/templates/template_3/components/ornaments/Rule";
import { SilverSeal } from "@/templates/template_3/components/ornaments/SilverSeal";
import { GuestName } from "./GuestName";

const dateSide = "border-y border-silver py-2 font-label text-[10.5px] uppercase tracking-[0.26em] text-ink";

/** The invitation card: oval portrait with the seal, the names, and the date block. */
export function Hero() {
  const { couple, event, heroPhoto, venue } = invitation;
  const t = copy.hero;

  return (
    <section id="home" aria-labelledby="couple-names" className="pt-4">
      <Frame className="bg-paper/60" innerClassName="px-5 pb-10 pt-9 text-center">
        <GuestName prefix={t.dear} className="mb-4 font-script text-[30px] leading-tight text-navy" />
        <p className="font-label text-[11px] uppercase tracking-[0.32em] text-dove">{t.together}</p>

        {heroPhoto && (
          <div className="relative mx-auto mt-7 w-[62%]">
            <div className="rounded-[50%] border border-silver p-2">
              <div className="relative aspect-3/4 overflow-hidden rounded-[50%] bg-linen ring-4 ring-paper">
                <Image
                  src={heroPhoto.src}
                  alt={heroPhoto.alt}
                  fill
                  priority
                  sizes="(max-width: 480px) 60vw, 280px"
                  className="object-cover"
                />
              </div>
            </div>
            <SilverSeal
              id="hero-seal"
              className="absolute -bottom-7 left-1/2 w-16 -translate-x-1/2 drop-shadow-[0_6px_8px_rgb(22_31_51/0.3)]"
            />
          </div>
        )}

        <h1 id="couple-names" className="mt-12 font-display uppercase leading-none text-navy">
          <span className="block pr-12 text-[44px] tracking-[0.1em]">{couple.bride}</span>
          <span className="-my-2 block font-script text-[76px] normal-case leading-[0.8] text-silver-deep">&amp;</span>
          <span className="block pl-12 text-[44px] tracking-[0.1em]">{couple.groom}</span>
        </h1>
        <p className="mt-6 text-[19px] italic text-dove">{t.invite}</p>
        <Rule className="mt-6" />

        <div className="mt-6 grid grid-cols-[1fr_auto_1fr] items-center gap-3">
          <p className={dateSide}>{event.weekday}</p>
          <p className="font-display text-[58px] leading-none text-navy">{event.day}</p>
          <p className={dateSide}>{event.monthYear}</p>
        </div>
        <p className="mt-5 text-[17px] italic text-dove">{event.timeLabel}</p>
        <p className="mt-1 font-label text-[11px] uppercase tracking-[0.3em] text-navy">{venue.name}</p>
      </Frame>
    </section>
  );
}
