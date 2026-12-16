import { Backdrop } from "@/templates/template_4/components/invitation/Backdrop";
import { Closing } from "@/templates/template_4/components/invitation/Closing";
import { CountdownSection } from "@/templates/template_4/components/invitation/CountdownSection";
import { Cover } from "@/templates/template_4/components/invitation/Cover";
import { Dock } from "@/templates/template_4/components/invitation/Dock";
import { Events } from "@/templates/template_4/components/invitation/Events";
import { Gallery } from "@/templates/template_4/components/invitation/Gallery";
import { Hero } from "@/templates/template_4/components/invitation/Hero";
import { RevealObserver } from "@/templates/template_4/components/invitation/RevealObserver";
import { Rsvp } from "@/templates/template_4/components/invitation/Rsvp";
import { Story } from "@/templates/template_4/components/invitation/Story";
import { Venue } from "@/templates/template_4/components/invitation/Venue";

export default function CandlelitGracePage() {
  return (
    <>
      <Cover />
      <Backdrop />

      <main className="relative z-10 mx-auto max-w-[480px] px-6 pb-32 pt-12">
        <Hero />
        <Story />
        <CountdownSection />
        <Events />
        <Gallery />
        <Venue />
        <Rsvp />
        <Closing />
      </main>

      <Dock />
      <RevealObserver />
    </>
  );
}
