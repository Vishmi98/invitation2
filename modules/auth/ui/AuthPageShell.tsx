import type { ReactNode } from "react";
import AuthNavbar from "./AuthNavbar";
import AuthVisual from "./AuthVisual";

type AuthPageShellProps = {
  children: ReactNode;
  activePage: "login" | "register";
};

export default function AuthPageShell({
  children,
  activePage,
}: AuthPageShellProps) {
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

      <AuthNavbar activePage={activePage} />

      <section className="relative mx-auto my-auto grid w-full max-w-[980px] overflow-hidden rounded-[2rem] border border-[#e8dcc3] bg-[#fffdf8] shadow-[0_28px_90px_rgba(91,74,47,0.16)] lg:grid-cols-[0.92fr_1.08fr]">
        <AuthVisual />
        {children}
      </section>
    </div>
  );
}
