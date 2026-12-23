import Link from "next/link";

type Props = {
  href: string;
  eyebrow: string;
  title: string;
  description: string;
  action: string;
};

export default function DashboardCard({
  href,
  eyebrow,
  title,
  description,
  action,
}: Props) {
  return (
    <Link
      href={href}
      className="group rounded-2xl border border-[#e1d5be] bg-[#faf6ee]/70 p-6 transition hover:-translate-y-1 hover:bg-white hover:shadow-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#b08d4c]"
    >
      <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#a68545]">
        {eyebrow}
      </p>
      <h2 className="mt-3 text-2xl font-semibold text-[#5b4a2f]">{title}</h2>
      <p className="mt-2 text-sm leading-relaxed text-[#6f614c]">
        {description}
      </p>
      <span className="mt-5 inline-block text-sm font-semibold text-[#8a6a2f]">
        {action} &rarr;
      </span>
    </Link>
  );
}
