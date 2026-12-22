/**
 * Every template shown on the home page. Each one lives at /templates/<slug>:
 * its route files in app/templates/<slug>/ and its code in templates/<slug>/.
 * To add a template, add those two folders, a phone screenshot in public/images/, and one entry here.
 */
export type TemplateInfo = {
  readonly slug: string;
  readonly name: string;
  /** Phone-size screenshot (about 390×780) shown on the home page card. */
  readonly image: string;
};

export const templates = [
  { slug: "template_1", name: "Bluebell Lace", image: "/images/1.png" },
  { slug: "template_2", name: "Golden Heritage", image: "/images/2.png" },
  { slug: "template_3", name: "Timeless Romance", image: "/images/3.png" },
  { slug: "template_4", name: "Candlelit Grace", image: "/images/4.png" },
  { slug: "template_5", name: "Autumn Vow", image: "/images/5.png" },
  { slug: "template_6", name: "Forest Vow", image: "/images/6.png" },
  { slug: "template_7", name: "Crimson Lace", image: "/images/7.png" },
  { slug: "template_8", name: "Ivory Editorial", image: "/images/8.png" },
] as const satisfies readonly TemplateInfo[];

export const protectedTargets = [
  ...templates.map((template) => ({
    slug: template.slug,
    name: template.name,
    href: templateHref(template.slug),
  })),
  {
    slug: "planner",
    name: "Wedding Table Planner",
    href: "/planner",
  },
] as const;

export function templateHref(slug: string): string {
  return `/templates/${slug}`;
}
