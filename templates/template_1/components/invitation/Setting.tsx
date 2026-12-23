
import { copy } from "@/templates/template_1/content/copy";
import { mapsEmbedUrl, mapsSearchUrl } from "@/templates/template_1/content/invitation";
import type { Template1Invitation } from "@/templates/template_1/content/types";
import { PinIcon } from "@/templates/template_1/components/ornaments/icons";
import { rv } from "@/templates/template_1/lib/reveal";
import { SectionHeading } from "./SectionHeading";

/** Ceremony and reception on a dusty-blue band, each map framed by a lace doily. */
export function Setting({ invitation }: { invitation: Template1Invitation }) {
  return (
    <section
      id="setting"
      aria-labelledby="setting-title"
      className="band my-8 px-4 py-20 sm:py-28"
    >
      <SectionHeading
        id="setting-title"
        title={copy.setting.title}
        script={copy.setting.script}
        light
      />

      <div className="mx-auto mt-14 grid max-w-5xl gap-16 md:grid-cols-2 md:gap-10">
        {invitation.venues.map((venue, i) => (
          <article
            key={venue.name}
            className="text-center"
            {...rv(i * 150)}
          >
            <p className="text-[12px] font-semibold uppercase tracking-[0.42em] text-gold-soft">
              {venue.label}
            </p>

            {/* Circular lace map frame */}
            <div className="relative mx-auto mt-6 aspect-square w-full max-w-[22rem]">

              {/* Google Map */}
              <div className="absolute inset-[16%] overflow-hidden rounded-full bg-white">
                <iframe
                  src={mapsEmbedUrl(venue.mapQuery)}
                  title={`${copy.setting.mapOf} ${venue.name}`}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="size-full border-0"
                />
              </div>

              {/* Lace doily image overlay */}
              <div
                className="pointer-events-none absolute inset-0 rounded-full bg-center bg-no-repeat"
                style={{
                  backgroundImage: "url('/images/placeholders/bg.png')",
                  backgroundSize: "100% 100%",
                  backgroundPosition: "center center",
                }}
              />
            </div>

            {/* Venue details */}
            <h3 className="mt-6 text-[32px] italic leading-tight sm:text-4xl">
              {venue.name}
            </h3>

            <p className="mt-2 text-[17px] italic text-gold-soft">
              {venue.address}
            </p>

            <p className="mt-2 text-[13px] font-semibold uppercase tracking-[0.25em] text-paper/80">
              {venue.time}
            </p>

            {/* Open Google Maps */}
            <a
              href={mapsSearchUrl(venue.mapQuery)}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-light mt-6"
            >
              <PinIcon className="size-4" />
              {copy.setting.openMap}
            </a>
          </article>
        ))}
      </div>
    </section>
  );
}
