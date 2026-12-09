import { copy } from "@/templates/template_3/content/copy";
import { invitation, mapsEmbedUrl, mapsSearchUrl } from "@/templates/template_3/content/invitation";
import { PinIcon } from "@/templates/template_3/components/ornaments/icons";
import { rv } from "@/templates/template_3/lib/reveal";
import { SectionTitle } from "./SectionTitle";

/** The map, with the venue card resting over its lower edge. */
export function Location() {
  const { venue } = invitation;
  const t = copy.location;

  return (
    <section id="location" className="mt-24">
      <SectionTitle script={t.script} title={t.title} />

      <div className="mt-10" {...rv()}>
        <div className="overflow-hidden border-4 border-white bg-white shadow-[0_18px_34px_-24px_rgb(22_31_51/0.55)] ring-1 ring-silver/60">
          <iframe
            title={t.map}
            src={mapsEmbedUrl(venue.mapQuery)}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            className="block h-72 w-full border-0 grayscale-[55%]"
            allowFullScreen
          />
        </div>

        <div className="relative mx-4 -mt-14 bg-paper/95 px-5 pb-7 pt-10 text-center shadow-[0_20px_36px_-24px_rgb(22_31_51/0.5)] ring-1 ring-silver/50 backdrop-blur-sm">
          <span className="absolute -top-6 left-1/2 grid size-12 -translate-x-1/2 place-items-center rounded-full bg-navy text-paper ring-4 ring-paper">
            <PinIcon className="size-5" />
          </span>
          <h3 className="font-display text-[23px] uppercase leading-snug tracking-[0.1em] text-navy">{venue.name}</h3>
          <p className="mt-2 text-[16.5px] italic text-dove">{venue.address}</p>
          <a href={mapsSearchUrl(venue.mapQuery)} target="_blank" rel="noopener noreferrer" className="btn-navy mt-6">
            {t.directions}
          </a>
        </div>
      </div>
    </section>
  );
}
