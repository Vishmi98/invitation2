import type { Metadata } from "next";
import Link from "next/link";
import { homeFontVariables } from "./(home)/fonts";
import "./(home)/home.css";

export const metadata: Metadata = {
  title: "Page not found · Wedding Invitation Templates",
};

/** 404 for any URL outside the home page and the templates (each has its own root layout). */
export default function GlobalNotFound() {
  return (
    <html lang="en" className={`${homeFontVariables} antialiased`}>
      <body className="bg-[#faf6ee]">
        <main className="flex min-h-dvh flex-col items-center justify-center px-6 text-center font-serif text-[#3f3a33]">
          <p className="text-xs font-semibold uppercase tracking-[0.35em] text-[#a68545]">Error 404</p>
          <h1 className="mt-4 font-script text-6xl leading-none text-[#5b4a2f] sm:text-7xl">Page not found</h1>
          <p className="mt-6 max-w-md text-lg italic text-[#5f5547]">
            This page doesn&rsquo;t exist. The invitation you are looking for may be one of our templates.
          </p>
          <Link
            href="/"
            className="mt-10 rounded-full border border-[#b08d4c] px-7 py-3 text-sm font-semibold uppercase tracking-[0.2em] text-[#8a6a2f] transition hover:bg-[#b08d4c] hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#b08d4c] focus-visible:ring-offset-4 focus-visible:ring-offset-[#faf6ee]"
          >
            See all templates
          </Link>
        </main>
      </body>
    </html>
  );
}
