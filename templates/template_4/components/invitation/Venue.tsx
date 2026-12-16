import { copy } from "@/templates/template_4/content/copy";
import { invitation, mapsEmbedUrl, mapsSearchUrl } from "@/templates/template_4/content/invitation";
import { ArchWindow } from "@/templates/template_4/components/ornaments/Arch";
import { ChurchIcon, GlassIcon, PenIcon, PinIcon } from "@/templates/template_4/components/ornaments/icons";
import { rv } from "@/templates/template_4/lib/reveal";
import { SectionHeading } from "./SectionHeading";

const ICONS = { church: ChurchIcon, pen: PenIcon, glass: GlassIcon };
const MAP_WINDOW = { ratio: 1.08, radius: 0.72 };

/** The ceremony venue on a map framed as a chapel window, then a card for each venue. */
export function Venue() {
  const { venues } = invitation;
  const t = copy.venue;

  return (
    <section id="venue" className="mt-24">
      <SectionHeading eyebrow={t.eyebrow} title={t.title} />

      <div className="mx-auto mt-10 w-[88%]" {...rv()}>
        <ArchWindow shape={MAP_WINDOW} glassClassName="bg-parchment">
          <iframe
            title={t.map}
            src={mapsEmbedUrl(venues[0].mapQuery)}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            className="absolute inset-0 size-full border-0 sepia-[25%]"
            allowFullScreen
          />
        </ArchWindow>
      </div>

      <ul className="mt-8 space-y-4">
        {venues.map((venue, i) => {
          const Icon = ICONS[venue.icon];
          return (
            <li
              key={venue.name}
              className="border border-gold/45 bg-paper/90 px-5 py-5 shadow-[0_18px_34px_-30px_rgb(28_38_30/0.6)]"
              {...rv(i * 90)}
            >
              <div className="flex items-start gap-4">
                <span className="grid size-11 shrink-0 place-items-center rounded-full bg-evergreen text-gold-light">
                  <Icon className="size-5" />
                </span>
                <div className="min-w-0">
                  <p className="font-display text-[10px] font-semibold uppercase tracking-[0.3em] text-gold-deep">{venue.label}</p>
                  <h3 className="mt-1 font-display text-[18px] uppercase leading-snug tracking-[0.06em] text-evergreen">
                    {venue.name}
                  </h3>
                  <p className="mt-1 text-[16px] italic leading-snug text-muted">{venue.address}</p>
                </div>
              </div>
              <a
                href={mapsSearchUrl(venue.mapQuery)}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-line mt-4 w-full"
              >
                <PinIcon className="size-4" />
                {t.directions}
              </a>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
