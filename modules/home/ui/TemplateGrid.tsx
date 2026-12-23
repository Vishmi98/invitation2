import Image from "next/image";
import { templateHref, templates } from "@/templates";
import { TemplateLink } from "./TemplateLink";

export default function TemplateGrid() {
  return (
    <main id="templates" className="relative mx-auto max-w-5xl scroll-mt-6 px-5 pb-24">
      <h2 className="sr-only">Templates</h2>
      <ul className="flex flex-wrap justify-center gap-x-5 gap-y-12 sm:gap-x-10">
        {templates.map((template) => (
          <li
            key={template.slug}
            className="w-[calc(50%-0.625rem)] sm:w-[calc((100%-5rem)/3)] sm:max-w-80"
          >
            <TemplateLink
              slug={template.slug}
              href={templateHref(template.slug)}
              className="group block rounded-4xl text-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#b08d4c] focus-visible:ring-offset-4 focus-visible:ring-offset-[#faf6ee]"
            >
              <div className="rounded-[1.75rem] border border-[#e8dcc3] bg-white p-1.5 shadow-lg shadow-[#b08d4c]/15 transition duration-300 group-hover:-translate-y-2 group-hover:shadow-2xl group-hover:shadow-[#b08d4c]/30 sm:rounded-[2.5rem] sm:p-2.5">
                <div className="relative aspect-1/2 overflow-hidden rounded-[1.375rem] bg-[#f3ecdc] sm:rounded-4xl">
                  <Image
                    src={template.image}
                    alt=""
                    fill
                    sizes="(min-width: 640px) 320px, 45vw"
                    className="object-cover object-top"
                  />
                </div>
              </div>

              <h3 className="mt-5 text-xl font-semibold text-[#4a3f2e] sm:mt-7 sm:text-3xl">
                {template.name}
              </h3>
              <span className="mt-2 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#8a6a2f] transition-colors group-hover:text-[#5b4a2f] sm:text-sm">
                View
                <span
                  aria-hidden="true"
                  className="inline-block transition-transform duration-300 group-hover:translate-x-1"
                >
                  &rarr;
                </span>
              </span>
            </TemplateLink>
          </li>
        ))}
      </ul>
    </main>
  );
}
