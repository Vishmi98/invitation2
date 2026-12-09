import { invitation } from "@/templates/template_1/content/invitation";
import { CountdownSection } from "@/templates/template_1/components/invitation/CountdownSection";
import { Footer } from "@/templates/template_1/components/invitation/Footer";
import { Gallery } from "@/templates/template_1/components/invitation/Gallery";
import { Hero } from "@/templates/template_1/components/invitation/Hero";
import { MusicButton } from "@/templates/template_1/components/invitation/MusicButton";
import { PetalFall } from "@/templates/template_1/components/invitation/PetalFall";
import { RevealObserver } from "@/templates/template_1/components/invitation/RevealObserver";
import { Rsvp } from "@/templates/template_1/components/invitation/Rsvp";
import { SaveTheDate } from "@/templates/template_1/components/invitation/SaveTheDate";
import { Schedule } from "@/templates/template_1/components/invitation/Schedule";
import { Setting } from "@/templates/template_1/components/invitation/Setting";
import { Story } from "@/templates/template_1/components/invitation/Story";

export default function InvitationPage() {
  const music = invitation.audio.music;

  return (
    <>
      <PetalFall />
      {music && <MusicButton src={music} />}

      <main>
        <Hero />
        <CountdownSection />
        <Story />
        <Schedule />
        <SaveTheDate />
        <Gallery />
        <Setting />
        <Rsvp />
      </main>

      <Footer />
      <RevealObserver />
    </>
  );
}
