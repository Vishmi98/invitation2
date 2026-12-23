import DashboardContent from "./DashboardContent";
import DashboardSidebar from "./DashboardSidebar";
import type { InvitationApiRecord } from "@/lib/invitations";

export default function DashboardPage({
  invitations,
}: {
  invitations: InvitationApiRecord[];
}) {
  return (
    <DashboardSidebar>
      <div className="relative min-h-[calc(100dvh-4rem)] overflow-hidden font-serif text-[#3f3a33] lg:min-h-[calc(100dvh-5rem)]">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -left-32 -top-40 size-[28rem] rounded-full bg-[#dbe7f1] opacity-50 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-32 -top-24 size-[26rem] rounded-full bg-[#f3dd9e] opacity-30 blur-3xl"
        />
        <DashboardContent invitations={invitations} />
      </div>
    </DashboardSidebar>
  );
}
