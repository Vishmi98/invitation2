import DashboardContent from "./DashboardContent";
import DashboardHeader from "./DashboardHeader";

export default function DashboardPage() {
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
      <DashboardHeader />
      <DashboardContent />
    </div>
  );
}
