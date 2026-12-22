"use client";

import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";

import { handleCleanCookie } from "@/utils/cookie.util";


export default function DashboardPage() {
  const router = useRouter();

  const handleLogout = () => {
    handleCleanCookie();
    router.replace("/");
    router.refresh();
  };

  return (
    <div className="relative min-h-dvh overflow-hidden bg-[#faf6ee] font-serif text-[#3f3a33]">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-32 -top-40 size-[28rem] rounded-full bg-[#dbe7f1] opacity-60 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-32 -top-24 size-[26rem] rounded-full bg-[#f3dd9e] opacity-40 blur-3xl"
      />

      <header className="relative z-10 mx-auto flex max-w-6xl items-center justify-between px-5 py-4 sm:px-8">
        <Link
          href="/"
          className="flex items-center gap-3 rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#b08d4c] focus-visible:ring-offset-4 focus-visible:ring-offset-[#faf6ee]"
        >
          <Image
            src="/images/placeholders/logo.webp"
            alt="Wedding invitation logo"
            width={50}
            height={50}
            priority
            className="size-20 object-contain"
          />
        </Link>

        <button
          type="button"
          onClick={handleLogout}
          className="rounded-full border border-[#d7c5a5] bg-white/80 px-5 py-2.5 text-sm font-semibold text-[#5b4a2f] shadow-sm transition hover:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#b08d4c] focus-visible:ring-offset-4 focus-visible:ring-offset-[#faf6ee]"
        >
          Logout
        </button>
      </header>

      <main className="relative mx-auto max-w-5xl px-5 pb-16 pt-10 sm:px-8 sm:pt-16">
        <section className="overflow-hidden rounded-[2rem] border border-[#e8dcc3] bg-[#fffdf8]/95 shadow-[0_28px_90px_rgba(91,74,47,0.16)]">
          <div className="bg-gradient-to-br from-[#f8f0df] via-[#f4e8d3] to-[#e9d9bd] px-6 py-10 sm:px-10 sm:py-14">
            <p className="text-xs font-semibold uppercase tracking-[0.32em] text-[#a68545]">
              Your dashboard
            </p>
            <h1 className="mt-3 font-script text-[52px] leading-none text-[#5b4a2f] sm:text-[68px]">
              Welcome back
            </h1>
            <p className="mt-4 max-w-xl text-base italic leading-relaxed text-[#6f614c]">
              Your wedding invitation journey starts here. Choose a template or
              open the wedding planner.
            </p>
          </div>

          <div className="grid gap-5 p-6 sm:grid-cols-2 sm:p-10">
            <Link
              href="/"
              className="group rounded-2xl border border-[#e1d5be] bg-[#faf6ee]/70 p-6 transition hover:-translate-y-1 hover:bg-white hover:shadow-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#b08d4c]"
            >
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#a68545]">
                Invitations
              </p>
              <h2 className="mt-3 text-2xl font-semibold text-[#5b4a2f]">
                Browse templates
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-[#6f614c]">
                Explore invitation designs for your celebration.
              </p>
              <span className="mt-5 inline-block text-sm font-semibold text-[#8a6a2f]">
                View templates &rarr;
              </span>
            </Link>

            <Link
              href="/planner"
              className="group rounded-2xl border border-[#e1d5be] bg-[#faf6ee]/70 p-6 transition hover:-translate-y-1 hover:bg-white hover:shadow-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#b08d4c]"
            >
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#a68545]">
                Planning
              </p>
              <h2 className="mt-3 text-2xl font-semibold text-[#5b4a2f]">
                Wedding planner
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-[#6f614c]">
                Organize guests, seating, and wedding details.
              </p>
              <span className="mt-5 inline-block text-sm font-semibold text-[#8a6a2f]">
                Open planner &rarr;
              </span>
            </Link>
          </div>
        </section>
      </main>
    </div>
  );
}