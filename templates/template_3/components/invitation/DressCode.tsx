import { copy } from "@/templates/template_3/content/copy";
import { invitation } from "@/templates/template_3/content/invitation";
import { Frame } from "@/templates/template_3/components/ornaments/Frame";
import { HangerIcon } from "@/templates/template_3/components/ornaments/icons";
import { rv } from "@/templates/template_3/lib/reveal";

/** What to wear, with the suggested colours as small diamond swatches. */
export function DressCode() {
  const { dressCode } = invitation;

  return (
    <div className="mt-12" {...rv()}>
      <Frame className="bg-paper/70" innerClassName="px-3 pb-8 pt-7 text-center">
        <HangerIcon className="mx-auto size-7 text-navy" />
        <p className="mt-3 font-label text-[11px] uppercase tracking-[0.3em] text-dove">{copy.dress.label}</p>
        <h3 className="mt-2 font-display text-[26px] uppercase tracking-[0.1em] text-navy">{dressCode.title}</h3>
        <p className="mx-auto mt-2 max-w-[17rem] text-[17px] italic leading-relaxed text-dove">{dressCode.note}</p>
        <ul className="mt-7 grid grid-cols-5 gap-1">
          {dressCode.colors.map((color) => (
            <li key={color.hex} className="flex flex-col items-center">
              <span
                aria-hidden="true"
                className="block size-8 rotate-45 rounded-[5px] border-2 border-white shadow-[0_6px_12px_-6px_rgb(22_31_51/0.6)] ring-1 ring-black/5"
                style={{ backgroundColor: color.hex }}
              />
              <span className="mt-4 font-label text-[8.5px] uppercase tracking-[0.12em] text-dove">{color.name}</span>
            </li>
          ))}
        </ul>
      </Frame>
    </div>
  );
}
