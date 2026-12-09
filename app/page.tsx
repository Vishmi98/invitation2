import { invitation } from "@/content/invitation";
import { CountdownSection } from "@/components/invitation/CountdownSection";
import { Footer } from "@/components/invitation/Footer";
import { Gallery } from "@/components/invitation/Gallery";
import { Hero } from "@/components/invitation/Hero";
import { MusicButton } from "@/components/invitation/MusicButton";
import { PetalFall } from "@/components/invitation/PetalFall";
import { RevealObserver } from "@/components/invitation/RevealObserver";
import { Rsvp } from "@/components/invitation/Rsvp";
import { SaveTheDate } from "@/components/invitation/SaveTheDate";
import { Schedule } from "@/components/invitation/Schedule";
import { Setting } from "@/components/invitation/Setting";
import { Story } from "@/components/invitation/Story";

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
