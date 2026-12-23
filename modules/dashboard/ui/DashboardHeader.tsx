"use client";

import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { handleCleanCookie } from "@/utils/cookie.util";

export default function DashboardHeader() {
  const router = useRouter();

  const handleLogout = () => {
    handleCleanCookie();
    router.replace("/");
    router.refresh();
  };

  return (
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
  );
}
