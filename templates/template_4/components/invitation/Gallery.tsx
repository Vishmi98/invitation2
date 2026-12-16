import { copy } from "@/templates/template_4/content/copy";
import { invitation } from "@/templates/template_4/content/invitation";
import { GalleryGrid } from "./GalleryGrid";
import { SectionHeading } from "./SectionHeading";

export function Gallery() {
  const t = copy.gallery;
  if (invitation.gallery.length === 0) return null;

  return (
    <section id="gallery" className="mt-24">
      <SectionHeading eyebrow={t.eyebrow} title={t.title} />
      <GalleryGrid images={invitation.gallery} />
      <p className="mt-6 text-center text-[15.5px] italic text-muted">{t.hint}</p>
    </section>
  );
}
