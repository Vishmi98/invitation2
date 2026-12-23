import Link from "next/link";

import type { InvitationApiRecord } from "@/lib/invitations";
import DashboardCard from "./DashboardCard";
import DashboardInvitationCard from "./DashboardInvitationCard";

export default function DashboardContent({
  invitations,
}: {
  invitations: InvitationApiRecord[];
}) {
  return (
    <main className="relative mx-auto max-w-6xl px-5 pb-16 pt-8 sm:px-8 sm:pt-12 lg:px-10">
      <section className="overflow-hidden rounded-[2rem] border border-[#e8dcc3] bg-[#fffdf8]/95 shadow-[0_28px_90px_rgba(91,74,47,0.16)]">
        <div className="bg-gradient-to-br from-[#f8f0df] via-[#f4e8d3] to-[#e9d9bd] px-6 py-10 sm:px-10 sm:py-14">
          <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.32em] text-[#a68545]">
                Your dashboard
              </p>
              <h1 className="mt-3 font-script text-[52px] leading-none text-[#5b4a2f] sm:text-[68px]">
                My invitations
              </h1>
              <p className="mt-4 max-w-xl text-base italic leading-relaxed text-[#6f614c]">
                Create a free draft, edit every detail, preview it, and publish
                it when it feels ready.
              </p>
            </div>
            <Link
              href="/dashboard/invitations/new"
              className="inline-flex h-12 items-center justify-center rounded-full bg-[#5b4a2f] px-6 text-sm font-semibold uppercase tracking-[0.14em] text-white shadow-[0_12px_28px_rgba(91,74,47,0.22)] transition hover:bg-[#433724]"
            >
              Create invitation
            </Link>
          </div>
        </div>

        <div className="p-6 sm:p-10">
          {invitations.length === 0 ? (
            <div className="rounded-2xl border border-dashed border-[#d7c5a5] bg-[#faf6ee]/70 px-6 py-10 text-center">
              <p className="text-lg font-semibold text-[#5b4a2f]">
                No invitations yet
              </p>
              <p className="mt-2 text-sm text-[#6f614c]">
                Start with a free template and edit every wedding detail.
              </p>
              <Link
                href="/dashboard/invitations/new"
                className="mt-5 inline-block text-sm font-semibold text-[#8a6a2f] underline-offset-4 hover:underline"
              >
                Create your first invitation
              </Link>
            </div>
          ) : (
            <div className="grid gap-5 sm:grid-cols-2">
              {invitations.map((invitation) => (
                <DashboardInvitationCard
                  key={invitation.id}
                  invitation={invitation}
                />
              ))}
            </div>
          )}
        </div>

        <div className="grid gap-5 border-t border-[#e8dcc3] p-6 sm:grid-cols-2 sm:p-10">
          <DashboardCard
            href="/"
            eyebrow="Invitations"
            title="Browse templates"
            description="Explore invitation designs for your celebration."
            action="View templates"
          />
          <DashboardCard
            href="/planner"
            eyebrow="Planning"
            title="Wedding planner"
            description="Organize guests, seating, and wedding details."
            action="Open planner"
          />
        </div>
      </section>
    </main>
  );
}
