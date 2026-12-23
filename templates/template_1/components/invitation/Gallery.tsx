import { copy } from "@/templates/template_1/content/copy";
import type { Template1Invitation } from "@/templates/template_1/content/types";
import { GalleryGrid } from "./GalleryGrid";
import { SectionHeading } from "./SectionHeading";

export function Gallery({ invitation }: { invitation: Template1Invitation }) {
  if (invitation.gallery.length === 0) return null;
  return (
    <section id="gallery" aria-labelledby="gallery-title" className="px-4 py-16 sm:py-24">
      <SectionHeading id="gallery-title" title={copy.gallery.title} script={copy.gallery.script} />
      <GalleryGrid images={invitation.gallery} />
    </section>
  );
}
