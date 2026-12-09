import { Sparkles } from "@/templates/template_3/components/ornaments/Sparkles";

/** Floral background and a few twinkling stars, behind everything. */
export function Backdrop() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
      style={{
        backgroundImage: "url('/images/template_3/bg.png')",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
        backgroundSize: "100% 100%",
      }}
    >
      <Sparkles className="text-silver-deep/60" />
    </div>
  );
}
