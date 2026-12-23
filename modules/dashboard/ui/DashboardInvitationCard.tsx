import Link from "next/link";

import type { InvitationApiRecord } from "@/lib/invitations";
import { invitationTextValue } from "@/lib/invitations";
import { templates } from "@/templates";

export default function DashboardInvitationCard({
  invitation,
}: {
  invitation: InvitationApiRecord;
}) {
  const template = templates.find(
    (item) => item.slug === invitation.templateSlug
  );
  const bride = invitationTextValue(invitation.content.couple.bride);
  const groom = invitationTextValue(invitation.content.couple.groom);
  const updated = new Intl.DateTimeFormat("en", {
    dateStyle: "medium",
  }).format(invitation.updatedAt);

  return (
    <article className="rounded-2xl border border-[#e1d5be] bg-[#faf6ee]/70 p-6">
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#a68545]">
            {template?.name ?? invitation.templateSlug}
          </p>
          <h2 className="mt-3 text-2xl font-semibold text-[#5b4a2f]">
            {bride} &amp; {groom}
          </h2>
        </div>
        <span
          className={`rounded-full px-3 py-1 text-xs font-semibold uppercase tracking-[0.12em] ${
            invitation.status === "published"
              ? "bg-[#dcebd9] text-[#3f6339]"
              : "bg-[#eee3cc] text-[#765d31]"
          }`}
        >
          {invitation.status}
        </span>
      </div>
      <p className="mt-3 text-sm text-[#6f614c]">Updated {updated}</p>
      <div className="mt-5 flex flex-wrap gap-4 text-sm font-semibold">
        <Link
          href={`/dashboard/invitations/${invitation.id}/edit`}
          className="text-[#8a6a2f] underline-offset-4 hover:underline"
        >
          Edit
        </Link>
        <Link
          href={`/dashboard/invitations/${invitation.id}/preview`}
          className="text-[#8a6a2f] underline-offset-4 hover:underline"
        >
          Preview
        </Link>
        <Link
          href={`/dashboard/invitations/${invitation.id}/replies`}
          className="text-[#8a6a2f] underline-offset-4 hover:underline"
        >
          RSVP replies
        </Link>
      </div>
    </article>
  );
}
