import { invitation as inv } from "@/templates/template_2/content/invitation";
import { ui } from "@/templates/template_2/content/ui";
import { SectionHeading } from "./SectionHeading";
import { GalleryGrid } from "./GalleryGrid";

export function Gallery() {
  return (
    <section id="gallery" className="section-tint scroll-mt-2 px-5 py-16">
      <SectionHeading eyebrow={ui.gallery.eyebrow} title={ui.gallery.title} />
      <GalleryGrid images={inv.images.gallery} />
    </section>
  );
}
