import type { SVGProps } from "react";

type IconProps = SVGProps<SVGSVGElement>;

function Icon({ children, ...props }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.5}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
      {...props}
    >
      {children}
    </svg>
  );
}

export function CalendarIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <rect x="3.5" y="5" width="17" height="15.5" rx="2" />
      <path d="M3.5 9.5h17M8 3v4M16 3v4" />
      <path d="M12 17.6s-2.6-1.6-2.6-3.3a1.3 1.3 0 0 1 2.6-.4 1.3 1.3 0 0 1 2.6.4c0 1.7-2.6 3.3-2.6 3.3z" />
    </Icon>
  );
}

export function PinIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <path d="M12 21s-6.8-6-6.8-11.3a6.8 6.8 0 0 1 13.6 0C18.8 15 12 21 12 21z" />
      <circle cx="12" cy="9.6" r="2.4" />
    </Icon>
  );
}

export function SpeakerIcon({ muted, ...props }: IconProps & { muted?: boolean }) {
  return (
    <Icon {...props}>
      <path d="M4 9.5v5h3.4l4.6 4V5.5l-4.6 4z" />
      {muted ? (
        <path d="m16 9.5 5 5m0-5-5 5" />
      ) : (
        <>
          <path d="M15.5 9.2a4 4 0 0 1 0 5.6" />
          <path d="M18.2 6.6a7.6 7.6 0 0 1 0 10.8" />
        </>
      )}
    </Icon>
  );
}

export function RingsIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <circle cx="9" cy="14.5" r="5" />
      <circle cx="15" cy="14.5" r="5" />
      <path d="m15 7.2 1.6-2h-3.2z" />
    </Icon>
  );
}

export function GlassIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <path d="M6 3.5h5l-.6 5.2a1.9 1.9 0 0 1-3.8 0z" />
      <path d="M8.5 10.6V19M6.3 19.5h4.4" />
      <path d="M13 3.5h5l-.6 5.2a1.9 1.9 0 0 1-3.8 0z" />
      <path d="M15.5 10.6V19M13.3 19.5h4.4" />
    </Icon>
  );
}

/** Clothes hanger, for the dress code. */
export function HangerIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <path d="M10 6a2 2 0 1 1 2.6 1.9c-.4.1-.6.5-.6.9v.7" />
      <path d="M12 9.5 3.6 15.6a1 1 0 0 0 .6 1.8h15.6a1 1 0 0 0 .6-1.8z" />
    </Icon>
  );
}

export function PhoneIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <path d="M5.2 4h3l1.5 3.9-1.9 1.4a10.6 10.6 0 0 0 4.9 4.9l1.4-1.9 3.9 1.5v3a1.9 1.9 0 0 1-2 1.9A15.5 15.5 0 0 1 3.3 6a1.9 1.9 0 0 1 1.9-2z" />
    </Icon>
  );
}

export function SendIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <path d="M20.5 3.5 3.5 10.6l6.8 2.6 2.6 6.8z" />
      <path d="M20.5 3.5 10.3 13.2" />
    </Icon>
  );
}

export function ChevronIcon({ dir, ...props }: IconProps & { dir: "left" | "right" }) {
  const d = dir === "left" ? "m14.5 6-6 6 6 6" : "m9.5 6 6 6-6 6";
  return (
    <Icon {...props}>
      <path d={d} />
    </Icon>
  );
}

/** Two lines of different lengths, for the menu button. */
export function MenuIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <path d="M4 9h16M8 15h12" />
    </Icon>
  );
}

export function CloseIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <path d="m6 6 12 12M18 6 6 18" />
    </Icon>
  );
}

/** Four-point star for the twinkling background. */
export function SparkleIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" focusable="false" {...props}>
      <path d="M12 2.5c.7 5 2.5 6.8 7.5 7.5-5 .7-6.8 2.5-7.5 7.5-.7-5-2.5-6.8-7.5-7.5 5-.7 6.8-2.5 7.5-7.5z" />
    </svg>
  );
}
