import { copy } from "@/templates/template_3/content/copy";
import { invitation } from "@/templates/template_3/content/invitation";
import { GalleryGrid } from "./GalleryGrid";
import { SectionTitle } from "./SectionTitle";

export function Gallery() {
  const t = copy.gallery;
  if (invitation.gallery.length === 0) return null;

  return (
    <section id="gallery" className="mt-24">
      <SectionTitle script={t.script} title={t.title} />
      <GalleryGrid images={invitation.gallery} />
      <p className="mt-4 text-center text-[15px] italic text-dove">{t.hint}</p>
    </section>
  );
}
