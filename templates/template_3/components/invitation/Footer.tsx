import { copy } from "@/templates/template_3/content/copy";
import { invitation, telHref } from "@/templates/template_3/content/invitation";
import { PhoneIcon } from "@/templates/template_3/components/ornaments/icons";
import { Rule } from "@/templates/template_3/components/ornaments/Rule";
import { SilverSeal } from "@/templates/template_3/components/ornaments/SilverSeal";
import { rv } from "@/templates/template_3/lib/reveal";

/** A signed close: the seal, "With love," the names and date, and the call buttons. */
export function Footer() {
  const { couple, event, contacts } = invitation;
  const t = copy.footer;

  return (
    <footer id="footer" className="mt-24 pb-6 text-center" {...rv()}>
      <Rule />
      <SilverSeal id="footer-seal" className="mx-auto mt-10 w-28 drop-shadow-[0_10px_14px_rgb(22_31_51/0.3)]" />
      <p className="mt-5 font-script text-[42px] leading-tight text-silver-deep">{t.love}</p>
      <p className="font-display text-[25px] uppercase tracking-[0.12em] text-navy">
        {couple.bride} <span className="font-script text-[40px] normal-case leading-none tracking-normal text-silver-deep">&amp;</span>{" "}
        {couple.groom}
      </p>
      <p className="mt-3 font-label text-[11px] tracking-[0.45em] text-dove">{event.shortDate}</p>

      <p className="mt-10 text-[16px] italic text-dove">{t.ask}</p>
      <div className="mt-4 grid grid-cols-2 gap-3">
        <a href={telHref(contacts.bride)} className="btn-outline">
          <PhoneIcon className="size-4" />
          {t.callBride}
        </a>
        <a href={telHref(contacts.groom)} className="btn-outline">
          <PhoneIcon className="size-4" />
          {t.callGroom}
        </a>
      </div>
    </footer>
  );
}
