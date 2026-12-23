import { copy } from "@/templates/template_1/content/copy";
import { telHref } from "@/templates/template_1/content/invitation";
import type { Template1Invitation } from "@/templates/template_1/content/types";
import { Divider } from "@/templates/template_1/components/ornaments/Divider";
import { HydrangeaCluster } from "@/templates/template_1/components/ornaments/HydrangeaCluster";
import { PhoneIcon } from "@/templates/template_1/components/ornaments/icons";
import { rv } from "@/templates/template_1/lib/reveal";

export function Footer({ invitation }: { invitation: Template1Invitation }) {
  const { couple, contacts } = invitation;

  return (
    <footer className="relative overflow-hidden px-4 pb-20 pt-14 text-center">
      <div className="mx-auto flex w-fit items-end" {...rv()} aria-hidden="true">
        <HydrangeaCluster className="w-24 -rotate-12" />
        <HydrangeaCluster className="-ml-6 w-16 -scale-x-100 rotate-6" />
      </div>

      <p className="mt-4 text-xl italic" {...rv(80)}>
        {copy.footer.thanks}
      </p>
      <p className="mt-2 text-balance font-script text-[50px] leading-tight text-petal-deep sm:text-7xl" {...rv(160)}>
        {couple.bride} <span className="text-gold">&amp;</span> {couple.groom}
      </p>
      <Divider className="mt-5" />
      <p className="mt-5 text-balance text-[12px] font-semibold uppercase tracking-[0.35em] text-petal">{copy.footer.signOff}</p>

      {contacts.length > 0 && (
        <ul className="mt-8 flex flex-wrap justify-center gap-x-8 gap-y-4">
          {contacts.map((contact) => (
            <li key={contact.phone}>
              <a
                href={telHref(contact.phone)}
                className="inline-flex flex-col items-center gap-0.5 rounded-lg px-4 py-2 transition-colors hover:bg-petal-mist/60"
                aria-label={`${copy.footer.call} ${contact.name}, ${contact.phone}`}
              >
                <span className="text-[11px] font-semibold uppercase tracking-[0.3em] text-petal">{contact.name}</span>
                <span className="inline-flex items-center gap-2 text-lg italic">
                  <PhoneIcon className="size-4 text-petal-deep" />
                  {contact.phone}
                </span>
              </a>
            </li>
          ))}
        </ul>
      )}
    </footer>
  );
}
