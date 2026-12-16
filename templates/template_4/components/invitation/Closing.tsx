import { copy } from "@/templates/template_4/content/copy";
import { invitation, telHref } from "@/templates/template_4/content/invitation";
import { ArchCard } from "@/templates/template_4/components/ornaments/Arch";
import { Divider } from "@/templates/template_4/components/ornaments/Divider";
import { PhoneIcon } from "@/templates/template_4/components/ornaments/icons";
import { Rosette } from "@/templates/template_4/components/ornaments/Rosette";
import { rv } from "@/templates/template_4/lib/reveal";

/** A dark "save the date" card under a rose window, then the call buttons. */
export function Closing() {
  const { couple, event, venues, contacts } = invitation;
  const t = copy.closing;

  return (
    <footer id="closing" className="mt-24 text-center">
      <div {...rv()}>
        <ArchCard tone="evergreen" rise={34} innerClassName="vault-light px-6 pb-10 pt-[9%]">
          <Rosette className="mx-auto size-24" />
          <p className="mt-4 font-script text-[46px] leading-tight text-gold-light">{t.save}</p>
          <p className="mt-1 font-display text-[19px] tracking-[0.3em] text-ivory">{event.shortDate}</p>
          <Divider className="mx-auto mt-5 text-gold-light/70" />
          <p className="mx-auto mt-5 max-w-[17rem] text-[18px] italic leading-relaxed text-ivory/80">{t.thanks}</p>
          <p className="mt-6 font-display text-[24px] uppercase tracking-[0.14em] text-ivory">
            {couple.bride}{" "}
            <span className="font-script text-[36px] normal-case leading-none tracking-normal text-gold-light">&amp;</span>{" "}
            {couple.groom}
          </p>
          <p className="mt-2 font-display text-[10.5px] font-semibold uppercase tracking-[0.3em] text-gold-light/80">
            {venues[0].name}
          </p>
        </ArchCard>
      </div>

      <div {...rv()}>
        <p className="mt-10 text-[16.5px] italic text-muted">{t.ask}</p>
        <div className="mt-4 grid grid-cols-2 gap-3">
          <a href={telHref(contacts.bride)} className="btn-line">
            <PhoneIcon className="size-4" />
            {t.callBride}
          </a>
          <a href={telHref(contacts.groom)} className="btn-line">
            <PhoneIcon className="size-4" />
            {t.callGroom}
          </a>
        </div>
        <p className="mt-10 font-script text-[30px] leading-tight text-gold-deep">{t.love}</p>
      </div>
    </footer>
  );
}
