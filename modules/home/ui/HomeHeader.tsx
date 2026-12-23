import { TemplateLink } from "./TemplateLink";

export default function HomeHeader() {
  return (
    <header className="relative mx-auto max-w-3xl px-6 pb-12 pt-20 text-center">
      <p className="text-xs font-semibold uppercase tracking-[0.35em] text-[#a68545]">
        Online wedding invitations
      </p>
      <h1 className="mt-5 font-script text-6xl leading-none text-[#5b4a2f] sm:text-7xl md:text-8xl">
        Choose your invitation
      </h1>

      <div aria-hidden="true" className="mt-8 flex items-center justify-center gap-3">
        <span className="h-px w-20 bg-gradient-to-r from-transparent to-[#c9a96e]" />
        <span className="size-2 rotate-45 border border-[#c9a96e]" />
        <span className="h-px w-20 bg-gradient-to-l from-transparent to-[#c9a96e]" />
      </div>

      <p className="mt-8 text-lg italic text-[#5f5547] sm:text-xl">
        Tap a design to open it.
      </p>
      <TemplateLink
        slug="planner"
        href="/planner"
        className="mt-5 inline-flex items-center gap-2 rounded-full border border-[#b08d4c]/45 bg-white/70 px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.18em] text-[#7d6131] transition hover:border-[#8a6a2f] hover:bg-white"
      >
        Open wedding table planner
        <span aria-hidden="true">&rarr;</span>
      </TemplateLink>
      <p className="mt-3 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#8a6a2f]">
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth={1.6}
          strokeLinecap="round"
          className="size-4"
          aria-hidden="true"
        >
          <rect x="4.5" y="10.5" width="15" height="10" rx="2" />
          <path d="M8 10.5V7.5a4 4 0 0 1 8 0v3" />
        </svg>
        Security code required
      </p>
    </header>
  );
}
