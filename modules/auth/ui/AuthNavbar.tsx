"use client";

import { getCookieToken } from "@/utils/cookie.util";
import Image from "next/image";
import Link from "next/link";
import { useSyncExternalStore } from "react";

type AuthNavbarProps = {
  activePage?: "login" | "register";
};

const subscribe = () => () => {};
const getServerSnapshot = () => false;
const getClientSnapshot = () => Boolean(getCookieToken());

export default function AuthNavbar({ activePage }: AuthNavbarProps) {
  const isLoggedIn = useSyncExternalStore(
    subscribe,
    getClientSnapshot,
    getServerSnapshot
  );

  return (
    <nav
      aria-label="Primary navigation"
      className="relative z-10 mx-auto flex max-w-6xl items-center justify-between px-5 py-1 sm:px-8"
    >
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

      {isLoggedIn ? (
        <Link
          href="/dashboard"
          className="rounded-full bg-[#5b4a2f] px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-[#433724] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#b08d4c] focus-visible:ring-offset-4 focus-visible:ring-offset-[#faf6ee]"
        >
          Go to dashboard
        </Link>
      ) : (
        <div className="flex items-center gap-2 sm:gap-3">
          <Link
            href="/login"
            aria-current={activePage === "login" ? "page" : undefined}
            className="rounded-full px-4 py-2 text-sm font-semibold text-[#5b4a2f] transition hover:bg-white/70 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#b08d4c] focus-visible:ring-offset-4 focus-visible:ring-offset-[#faf6ee]"
          >
            Login
          </Link>
          <Link
            href="/register"
            aria-current={activePage === "register" ? "page" : undefined}
            className="rounded-full bg-[#5b4a2f] px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-[#433724] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#b08d4c] focus-visible:ring-offset-4 focus-visible:ring-offset-[#faf6ee]"
          >
            Get started
          </Link>
        </div>
      )}
    </nav>
  );
}
