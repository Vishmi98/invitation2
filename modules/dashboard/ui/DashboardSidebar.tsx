"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useState, type ReactNode } from "react";

import { getCookieUser, handleCleanCookie } from "@/utils/cookie.util";

type IconName = "overview" | "create" | "planner" | "templates";

const navigation: {
  label: string;
  description: string;
  href: string;
  icon: IconName;
  active: (pathname: string) => boolean;
}[] = [
  {
    label: "Overview",
    description: "Your invitation dashboard",
    href: "/dashboard",
    icon: "overview",
    active: (pathname) => pathname === "/dashboard",
  },
  {
    label: "Create invitation",
    description: "Start a new wedding invitation",
    href: "/dashboard/invitations/new",
    icon: "create",
    active: (pathname) =>
      pathname === "/dashboard/invitations/new" ||
      pathname.includes("/dashboard/invitations/"),
  },
  {
    label: "Wedding planner",
    description: "Organize your celebration",
    href: "/planner",
    icon: "planner",
    active: (pathname) => pathname.startsWith("/planner"),
  },
  {
    label: "Browse templates",
    description: "Explore invitation designs",
    href: "/",
    icon: "templates",
    active: (pathname) => pathname === "/",
  },
];

function NavIcon({ name }: { name: IconName }) {
  const paths: Record<IconName, ReactNode> = {
    overview: (
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M3.75 3.75h6.5v6.5h-6.5v-6.5Zm10 0h6.5v6.5h-6.5v-6.5Zm-10 10h6.5v6.5h-6.5v-6.5Zm10 0h6.5v6.5h-6.5v-6.5Z"
      />
    ),
    create: (
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M12 5.25v13.5M5.25 12h13.5"
      />
    ),
    planner: (
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M6.75 3.75v3m10.5-3v3M4.5 9.75h15M6 5.25h12A1.5 1.5 0 0 1 19.5 6.75v11A1.5 1.5 0 0 1 18 19.25H6A1.5 1.5 0 0 1 4.5 17.75v-11A1.5 1.5 0 0 1 6 5.25Z"
      />
    ),
    templates: (
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M4.5 5.25A1.5 1.5 0 0 1 6 3.75h12A1.5 1.5 0 0 1 19.5 5.25v13.5A1.5 1.5 0 0 1 18 20.25H6a1.5 1.5 0 0 1-1.5-1.5V5.25Zm3.75 3h7.5m-7.5 3h7.5m-7.5 3h4.5"
      />
    ),
  };

  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      className="size-5 shrink-0"
    >
      {paths[name]}
    </svg>
  );
}

function SidebarContent({ close }: { close: () => void }) {
  const pathname = usePathname();
  const router = useRouter();

  const handleLogout = () => {
    handleCleanCookie();
    router.replace("/");
    router.refresh();
  };

  return (
    <>
      <div className="flex h-24 items-center px-7">
        <Link
          href="/dashboard"
          onClick={close}
          className="flex items-center gap-3 rounded-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#b08d4c]"
        >
          <Image
            src="/images/placeholders/logo.webp"
            alt="Wedding invitation logo"
            width={52}
            height={52}
            priority
            className="size-12 object-contain"
          />
          <div>
            <p className="font-script text-[26px] leading-none text-[#5b4a2f]">
              Ever After
            </p>
            <p className="mt-1 text-[10px] font-semibold uppercase tracking-[0.22em] text-[#a68545]">
              Wedding studio
            </p>
          </div>
        </Link>
      </div>

      <nav aria-label="Dashboard navigation" className="flex-1 px-4 py-5">
        <p className="px-3 text-[10px] font-semibold uppercase tracking-[0.24em] text-[#a69a88]">
          Workspace
        </p>
        <div className="mt-3 space-y-1.5">
          {navigation.map((item) => {
            const active = item.active(pathname);
            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={close}
                aria-current={active ? "page" : undefined}
                className={`group flex items-center gap-3 rounded-2xl px-3 py-3 transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#b08d4c] ${
                  active
                    ? "bg-[#5b4a2f] text-white shadow-[0_10px_24px_rgba(91,74,47,0.18)]"
                    : "text-[#716553] hover:bg-[#f1e8d8] hover:text-[#5b4a2f]"
                }`}
              >
                <span
                  className={`grid size-9 place-items-center rounded-xl ${
                    active
                      ? "bg-white/12 text-[#f3dd9e]"
                      : "bg-[#f4ead9] text-[#8a6a2f]"
                  }`}
                >
                  <NavIcon name={item.icon} />
                </span>
                <span className="min-w-0">
                  <span className="block text-sm font-semibold">
                    {item.label}
                  </span>
                  <span
                    className={`mt-0.5 block text-[11px] ${
                      active ? "text-white/65" : "text-[#9a8c78]"
                    }`}
                  >
                    {item.description}
                  </span>
                </span>
              </Link>
            );
          })}
        </div>
      </nav>

      <div className="px-4 pb-5">
        <div className="rounded-2xl border border-[#e6dac4] bg-[#f8f1e5] p-4">
          <p className="text-xs font-semibold text-[#5b4a2f]">
            Your celebration, in one place
          </p>
          <p className="mt-1 text-[11px] leading-relaxed text-[#7d705d]">
            Create, edit, preview, and share your invitation.
          </p>
        </div>
        <button
          type="button"
          onClick={handleLogout}
          className="mt-3 flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-semibold text-[#716553] transition hover:bg-[#f1e8d8] hover:text-[#5b4a2f] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#b08d4c]"
        >
          <svg
            aria-hidden="true"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.7"
            className="size-5"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M15.75 8.25V6.5A2.5 2.5 0 0 0 13.25 4h-5A2.5 2.5 0 0 0 5.75 6.5v11A2.5 2.5 0 0 0 8.25 20h5a2.5 2.5 0 0 0 2.5-2.5v-1.75m-4-3.75h7m0 0-2.25-2.25m2.25 2.25-2.25 2.25"
            />
          </svg>
          Log out
        </button>
      </div>
    </>
  );
}

export default function DashboardSidebar({
  children,
}: {
  children: ReactNode;
}) {
  const [open, setOpen] = useState(false);

  return (
    <div className="min-h-dvh bg-[#faf6ee] lg:flex">
      <aside className="hidden w-[280px] shrink-0 border-r border-[#e6dac4] bg-[#fffdf8] lg:flex lg:h-dvh lg:flex-col lg:fixed lg:inset-y-0 lg:left-0">
        <SidebarContent close={() => undefined} />
      </aside>

      {open ? (
        <div className="fixed inset-0 z-50 lg:hidden">
          <button
            type="button"
            aria-label="Close navigation"
            onClick={() => setOpen(false)}
            className="absolute inset-0 bg-[#3f3a33]/40 backdrop-blur-sm"
          />
          <aside className="relative flex h-full w-[280px] flex-col bg-[#fffdf8] shadow-2xl">
            <button
              type="button"
              aria-label="Close navigation"
              onClick={() => setOpen(false)}
              className="absolute right-4 top-4 grid size-9 place-items-center rounded-full text-[#6f614c] hover:bg-[#f1e8d8] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#b08d4c]"
            >
              <svg
                aria-hidden="true"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                className="size-5"
              >
                <path
                  strokeLinecap="round"
                  d="m6.5 6.5 11 11m0-11-11 11"
                />
              </svg>
            </button>
            <SidebarContent close={() => setOpen(false)} />
          </aside>
        </div>
      ) : null}

      <div className="min-w-0 flex-1 lg:ml-[280px]">
        <header className="sticky top-0 z-30 flex h-16 items-center justify-between border-b border-[#e6dac4]/80 bg-[#faf6ee]/90 px-5 backdrop-blur-xl sm:px-8 lg:h-20 lg:px-10">
          <div className="flex items-center gap-3">
            <button
              type="button"
              aria-label="Open navigation"
              onClick={() => setOpen(true)}
              className="grid size-10 place-items-center rounded-xl border border-[#e1d5be] bg-white text-[#5b4a2f] shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#b08d4c] lg:hidden"
            >
              <svg
                aria-hidden="true"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                className="size-5"
              >
                <path
                  strokeLinecap="round"
                  d="M4.5 7h15M4.5 12h15M4.5 17h15"
                />
              </svg>
            </button>
            <div>
              <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-[#a68545]">
                Wedding studio
              </p>
              <p className="text-sm font-semibold text-[#5b4a2f] sm:text-base">
                Dashboard
              </p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <div className="hidden text-right sm:block">
              <p className="text-xs font-semibold text-[#5b4a2f]">
                Your workspace
              </p>
              <p className="text-[11px] text-[#8d806c]">
                Invitation manager
              </p>
            </div>
            <div className="grid size-10 place-items-center rounded-full bg-[#5b4a2f] text-sm font-semibold text-white shadow-sm">
              WS
            </div>
          </div>
        </header>
        {children}
      </div>
    </div>
  );
}
