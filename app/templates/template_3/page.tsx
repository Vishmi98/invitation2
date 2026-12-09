import { Backdrop } from "@/templates/template_3/components/invitation/Backdrop";
import { CountdownSection } from "@/templates/template_3/components/invitation/CountdownSection";
import { Cover } from "@/templates/template_3/components/invitation/Cover";
import { Details } from "@/templates/template_3/components/invitation/Details";
import { Footer } from "@/templates/template_3/components/invitation/Footer";
import { Gallery } from "@/templates/template_3/components/invitation/Gallery";
import { Header } from "@/templates/template_3/components/invitation/Header";
import { Hero } from "@/templates/template_3/components/invitation/Hero";
import { Location } from "@/templates/template_3/components/invitation/Location";
import { RevealObserver } from "@/templates/template_3/components/invitation/RevealObserver";
import { Rsvp } from "@/templates/template_3/components/invitation/Rsvp";
import { Story } from "@/templates/template_3/components/invitation/Story";

export default function MidnightSealPage() {
  return (
    <>
      <Cover />
      <Backdrop />
      <Header />

      <main className="relative z-10 mx-auto max-w-[480px] px-5 pb-16 pt-20">
        <Hero />
        <CountdownSection />
        <Story />
        <Details />
        <Gallery />
        <Location />
        <Rsvp />
        <Footer />
      </main>

      <RevealObserver />
    </>
  );
}
