import Image from "next/image";
import { templateHref, templates } from "@/templates";
import AuthNavbar from "@/modules/auth/ui/AuthNavbar";
import { TemplateLink } from "./TemplateLink";
import { UnlockDialog } from "./UnlockDialog";

/**
 * Home page: a phone-screen preview of each template. Templates are private, so a card asks for
 * the security code (UnlockDialog) before opening the live template.
 */
export default function HomePage() {
  return (
    <div className="relative min-h-dvh overflow-hidden bg-[#faf6ee] font-serif text-[#3f3a33]">
      {/* Soft glows behind the header */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-32 -top-40 size-[28rem] rounded-full bg-[#dbe7f1] opacity-60 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-32 -top-24 size-[26rem] rounded-full bg-[#f3dd9e] opacity-40 blur-3xl"
      />

      <AuthNavbar />

      <header className="relative mx-auto max-w-3xl px-6 pb-12 pt-20 text-center">
        <p className="text-xs font-semibold uppercase tracking-[0.35em] text-[#a68545]">Online wedding invitations</p>
        <h1 className="mt-5 font-script text-6xl leading-none text-[#5b4a2f] sm:text-7xl md:text-8xl">
          Choose your invitation
        </h1>

        <div aria-hidden="true" className="mt-8 flex items-center justify-center gap-3">
          <span className="h-px w-20 bg-gradient-to-r from-transparent to-[#c9a96e]" />
          <span className="size-2 rotate-45 border border-[#c9a96e]" />
          <span className="h-px w-20 bg-gradient-to-l from-transparent to-[#c9a96e]" />
        </div>

        <p className="mt-8 text-lg italic text-[#5f5547] sm:text-xl">Tap a design to open it.</p>
        <TemplateLink
          slug="planner"
          href="/planner"
          className="mt-5 inline-flex items-center gap-2 rounded-full border border-[#b08d4c]/45 bg-white/70 px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.18em] text-[#7d6131] transition hover:border-[#8a6a2f] hover:bg-white"
        >
          Open wedding table planner
          <span aria-hidden="true">&rarr;</span>
        </TemplateLink>
        <p className="mt-3 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#8a6a2f]">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.6} strokeLinecap="round" className="size-4" aria-hidden="true">
            <rect x="4.5" y="10.5" width="15" height="10" rx="2" />
            <path d="M8 10.5V7.5a4 4 0 0 1 8 0v3" />
          </svg>
          Security code required
        </p>
      </header>

      <main id="templates" className="relative mx-auto max-w-5xl scroll-mt-6 px-5 pb-24">
        <h2 className="sr-only">Templates</h2>
        {/* Two per row on phones (an odd last card is centred), three per row from sm up */}
        <ul className="flex flex-wrap justify-center gap-x-5 gap-y-12 sm:gap-x-10">
          {templates.map((template) => (
            <li key={template.slug} className="w-[calc(50%-0.625rem)] sm:w-[calc((100%-5rem)/3)] sm:max-w-80">
              <TemplateLink
                slug={template.slug}
                href={templateHref(template.slug)}
                className="group block rounded-4xl text-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#b08d4c] focus-visible:ring-offset-4 focus-visible:ring-offset-[#faf6ee]"
              >
                {/* Phone-shaped frame around the screenshot */}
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

                <h3 className="mt-5 text-xl font-semibold text-[#4a3f2e] sm:mt-7 sm:text-3xl">{template.name}</h3>
                <span className="mt-2 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#8a6a2f] transition-colors group-hover:text-[#5b4a2f] sm:text-sm">
                  View
                  <span aria-hidden="true" className="inline-block transition-transform duration-300 group-hover:translate-x-1">
                    &rarr;
                  </span>
                </span>
              </TemplateLink>
            </li>
          ))}
        </ul>
      </main>

      <UnlockDialog />

      <footer className="relative border-t border-[#e8dcc3] px-6 py-10 text-center">
        <p className="font-script text-4xl text-[#a68545]">With love</p>
        <p className="mt-2 text-sm italic text-[#8b7f6c]">More templates are on the way.</p>
      </footer>
    </div>
  );
}
