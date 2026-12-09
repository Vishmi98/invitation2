import type { ReactNode } from "react";
import type { ScheduleIcon as ScheduleIconName } from "@/templates/template_1/content/invitation";

type IconProps = { className?: string };

function Icon({ className, children }: IconProps & { children: ReactNode }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.5}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
      focusable="false"
    >
      {children}
    </svg>
  );
}

const SCHEDULE: Record<ScheduleIconName, ReactNode> = {
  // An arched church doorway.
  arrival: (
    <>
      <path d="M5 21V10.5a7 7 0 0 1 14 0V21" />
      <path d="M3 21h18" />
      <path d="M10 21v-4.5a2 2 0 0 1 4 0V21" />
      <path d="M12 3.5V2M11 2.75h2" />
    </>
  ),
  // Two rings with a small diamond.
  rings: (
    <>
      <circle cx="9" cy="14.5" r="5" />
      <circle cx="15" cy="14.5" r="5" />
      <path d="M15 4.2l1.6 2-1.6 2.3-1.6-2.3z" />
    </>
  ),
  // Two glasses touching.
  glass: (
    <>
      <path d="M5 3h5l-.4 4.2a2.1 2.1 0 0 1-4.2 0z" />
      <path d="M7.5 9.4V18M5.5 18h4" />
      <path d="M14 3h5l-.4 4.2a2.1 2.1 0 0 1-4.2 0z" />
      <path d="M16.5 9.4V18M14.5 18h4" />
      <path d="M11 2.5l1-1.5M12 4l1.5-.5" />
    </>
  ),
  // A covered dinner plate.
  dinner: (
    <>
      <path d="M3 18h18" />
      <path d="M5 18a7 7 0 0 1 14 0" />
      <path d="M12 11V9M10.5 9h3" />
      <path d="M4.5 21h15" />
    </>
  ),
  // A pair of musical notes.
  music: (
    <>
      <path d="M9 18V5.5l10-2V16" />
      <circle cx="6.5" cy="18" r="2.5" />
      <circle cx="16.5" cy="16" r="2.5" />
      <path d="M9 9l10-2" />
    </>
  ),
  // A crescent moon and two stars.
  moon: (
    <>
      <path d="M19.5 14.5A8 8 0 1 1 9.5 4.5a6.3 6.3 0 0 0 10 10z" />
      <path d="M17 3.5v3M15.5 5h3" />
      <path d="M21 8.5v1.6M20.2 9.3h1.6" />
    </>
  ),
};

export function ScheduleIcon({ name, className }: IconProps & { name: ScheduleIconName }) {
  return <Icon className={className}>{SCHEDULE[name]}</Icon>;
}

export function PhoneIcon({ className }: IconProps) {
  return (
    <Icon className={className}>
      <path d="M5 3.5h3.2l1.6 4.2-2.1 1.3a11 11 0 0 0 5.3 5.3l1.3-2.1 4.2 1.6V17a2 2 0 0 1-2.2 2A15.5 15.5 0 0 1 3 5.7a2 2 0 0 1 2-2.2z" />
    </Icon>
  );
}

export function PinIcon({ className }: IconProps) {
  return (
    <Icon className={className}>
      <path d="M12 21s-6.5-5.6-6.5-11a6.5 6.5 0 0 1 13 0c0 5.4-6.5 11-6.5 11z" />
      <circle cx="12" cy="10" r="2.4" />
    </Icon>
  );
}

export function CalendarIcon({ className }: IconProps) {
  return (
    <Icon className={className}>
      <rect x="3.5" y="5" width="17" height="15.5" rx="2" />
      <path d="M3.5 10h17M8 3v4M16 3v4" />
      <path d="M12 13.2l.9 1.6 1.7.3-1.2 1.2.3 1.7-1.7-.8-1.7.8.3-1.7-1.2-1.2 1.7-.3z" />
    </Icon>
  );
}

export function ChevronIcon({ className, dir = "down" }: IconProps & { dir?: "down" | "left" | "right" }) {
  const d = dir === "left" ? "M15 5l-7 7 7 7" : dir === "right" ? "M9 5l7 7-7 7" : "M5 9l7 7 7-7";
  return (
    <Icon className={className}>
      <path d={d} />
    </Icon>
  );
}

export function CloseIcon({ className }: IconProps) {
  return (
    <Icon className={className}>
      <path d="M6 6l12 12M18 6L6 18" />
    </Icon>
  );
}

export function MusicIcon({ className, muted = false }: IconProps & { muted?: boolean }) {
  return (
    <Icon className={className}>
      <path d="M9 18V5.5l10-2V16" />
      <circle cx="6.5" cy="18" r="2.5" />
      <circle cx="16.5" cy="16" r="2.5" />
      {muted && <path d="M3 3l18 18" />}
    </Icon>
  );
}
