import { Cover } from "@/templates/template_2/components/invitation/Cover";
import { CountdownSection, EventDetails } from "@/templates/template_2/components/invitation/EventDetails";
import { FloatingControls } from "@/templates/template_2/components/invitation/FloatingControls";
import { Gallery } from "@/templates/template_2/components/invitation/Gallery";
import { Hero } from "@/templates/template_2/components/invitation/Hero";
import { RevealObserver } from "@/templates/template_2/components/invitation/RevealObserver";
import { Rsvp } from "@/templates/template_2/components/invitation/Rsvp";
import { SaveTheDate } from "@/templates/template_2/components/invitation/SaveTheDate";
import { SectionNav } from "@/templates/template_2/components/invitation/SectionNav";
import { Venue } from "@/templates/template_2/components/invitation/Venue";
import { GoldDust } from "@/templates/template_2/components/ornaments/GoldDust";

export default function InvitationPage() {
  return (
    <>
      <Cover />
      <FloatingControls />
      <GoldDust />

      <main className="page-col">
        <Hero />
        <CountdownSection />
        <EventDetails />
        <Gallery />
        <Venue />
        <Rsvp />
        <SaveTheDate />
      </main>

      <SectionNav />
      <RevealObserver />
    </>
  );
}
