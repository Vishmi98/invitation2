import DashboardCard from "./DashboardCard";

export default function DashboardContent() {
  return (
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
