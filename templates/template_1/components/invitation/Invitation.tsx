import type { Template1Invitation } from "@/templates/template_1/content/types";
import { CountdownSection } from "./CountdownSection";
import { Footer } from "./Footer";
import { Gallery } from "./Gallery";
import { Hero } from "./Hero";
import { MusicButton } from "./MusicButton";
import { PetalFall } from "./PetalFall";
import { RevealObserver } from "./RevealObserver";
import { Rsvp } from "./Rsvp";
import { SaveTheDate } from "./SaveTheDate";
import { Schedule } from "./Schedule";
import { Setting } from "./Setting";
import { Story } from "./Story";

type Props = {
  invitation: Template1Invitation;
  invitationId?: string;
};

export function Invitation({ invitation, invitationId }: Props) {
  const music = invitation.audio.music;

  return (
    <>
      <PetalFall />
      {music && <MusicButton src={music} />}

      <main>
        <Hero invitation={invitation} />
        <CountdownSection invitation={invitation} />
        <Story invitation={invitation} />
        <Schedule invitation={invitation} />
        <SaveTheDate invitation={invitation} />
        <Gallery invitation={invitation} />
        <Setting invitation={invitation} />
        <Rsvp invitation={invitation} invitationId={invitationId} />
      </main>

      <Footer invitation={invitation} />
      <RevealObserver />
    </>
  );
}
