import { invitation } from "@/templates/template_3/content/invitation";
import { cn } from "@/templates/template_3/lib/reveal";

/** "A ◇ R": the two initials with a small open diamond between them. */
export function Monogram({ className }: { className?: string }) {
  const [first, second] = invitation.couple.monogram;
  return (
    <span className={cn("inline-flex items-center gap-[0.22em] font-display leading-none", className)}>
      {first}
      <span aria-hidden="true" className="size-[0.2em] rotate-45 border border-current opacity-60" />
      {second}
    </span>
  );
}
