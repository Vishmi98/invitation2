import Image from "next/image";
import { copy } from "@/templates/template_1/content/copy";
import type { Template1Invitation } from "@/templates/template_1/content/types";
import { HydrangeaCluster } from "@/templates/template_1/components/ornaments/HydrangeaCluster";
import { cn, rv } from "@/templates/template_1/lib/reveal";
import { LaceCard } from "./LaceCard";
import { SectionHeading } from "./SectionHeading";

export function Story({ invitation }: { invitation: Template1Invitation }) {
  const { story } = invitation;
  const photo = story.photo;

  return (
    <section id="story" aria-labelledby="story-title" className="md:px-4 py-16 sm:py-24">
      <SectionHeading id="story-title" title={copy.story.title} script={copy.story.script} />

      <div
        className={cn(
          "mx-auto mt-14 grid max-w-4xl items-center gap-15",
          photo && "md:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] md:gap-12",
        )}
      >
        {photo && (
          <figure className="relative mx-auto w-full max-w-[18rem]" {...rv()}>
            <div className="rounded-t-full bg-lace p-2 shadow-[0_20px_40px_-24px_rgb(61_85_110/0.6)] ring-1 ring-petal-soft">
              <div className="relative aspect-3/4 overflow-hidden rounded-t-full">
                <Image src={photo.src} alt={photo.alt} fill sizes="(max-width: 768px) 18rem, 20rem" className="object-cover" />
                <span className="pointer-events-none absolute inset-2 rounded-t-full border border-dotted border-white/80" aria-hidden="true" />
              </div>
            </div>
            <HydrangeaCluster className="pointer-events-none absolute -bottom-10 -left-12 w-36 -rotate-12" />
          </figure>
        )}

        <div {...rv(150)}>
          <LaceCard className="mx-auto w-full max-w-xl px-6 md:px-4 py-5">
            <div className="space-y-4 text-center text-[16px] md:text-[19px] leading-relaxed md:text-left">
              {story.paragraphs.map((text, i) => (
                <p key={i} className={cn(i === 0 && "first-letter:float-left first-letter:mr-2 first-letter:font-script first-letter:text-[64px] first-letter:leading-[0.8] first-letter:text-petal-deep")}>
                  {text}
                </p>
              ))}
            </div>
          </LaceCard>
        </div>
      </div>
    </section>
  );
}
