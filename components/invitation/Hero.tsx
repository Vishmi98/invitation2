import { copy } from "@/content/copy";
import { invitation } from "@/content/invitation";
import { Divider } from "@/components/ornaments/Divider";
import { HydrangeaCluster } from "@/components/ornaments/HydrangeaCluster";
import { ChevronIcon } from "@/components/ornaments/icons";
import { LaceDoily } from "@/components/ornaments/LaceDoily";
import { delay } from "@/lib/reveal";
import { GuestGreeting } from "./GuestGreeting";
import { LaceCard } from "./LaceCard";

/** The invitation itself: a lace card under a doily monogram, framed by hydrangeas. */
export function Hero() {
  const { couple, families, event, venues } = invitation;
  const ceremony = venues[0];

  return (
    <section
      aria-label={`${couple.bride} & ${couple.groom}`}
      className="relative isolate flex min-h-[100svh] flex-col items-center justify-center overflow-hidden  pb-24 pt-28"
    >
      {/* Hydrangeas in the corners */}
      <div className="bloom pointer-events-none absolute -left-24 -top-20 -z-10 w-72 sm:-left-16 sm:w-[26rem]" style={delay(100)}>
        <HydrangeaCluster className="sway w-full origin-top-left" />
      </div>
      <div
        className="bloom pointer-events-none absolute -right-14 top-24 -z-10 hidden w-44 sm:block lg:right-[8%]"
        style={delay(500)}
      >
        <HydrangeaCluster className="sway w-full -scale-x-100 opacity-80" />
      </div>
      <div className="bloom pointer-events-none absolute -bottom-20 -right-24 -z-10 w-72 rotate-180 sm:-right-16 sm:w-[26rem]" style={delay(300)}>
        <HydrangeaCluster className="sway w-full origin-top-left" />
      </div>

      <LaceCard className="w-full max-w-lg" contentClassName="pt-1 text-center">
        {/* Doily monogram sitting on the card's top edge */}
        <div
          className="relative mx-auto -mt-[5rem] mb-5
             w-40 h-40 rounded-full bg-white
             bg-center bg-no-repeat"
          style={{
            ...delay(200),
            backgroundImage: "url('/images/placeholders/init.png')",
            backgroundSize: "100% 100%",
            backgroundPosition: "center center",
          }}
        >
          <span className="absolute inset-0 flex items-center justify-center font-script text-[44px] leading-none text-petal-deep">
            <span>
              {couple.bride.charAt(0)}
              <span className="mx-0.5 text-[30px] text-gold">&amp;</span>
              {couple.groom.charAt(0)}
            </span>
          </span>
        </div>

        <div className="rise" style={delay(300)}>
          <GuestGreeting prefix={copy.hero.dear} className="mb-3 text-lg italic text-petal-deep" />
        </div>
        <p className="rise md:pt-2 text-[11px] md:text-[12px] font-semibold uppercase tracking-[0.2em] text-petal" style={delay(400)}>
          {copy.hero.invited}
        </p>
        <p className="rise mt-1 text-base md:text-lg italic" style={delay(500)}>
          {copy.hero.toWedding}
        </p>

        <h1 className="mt-3 md:mt-5">
          <span className="rise block font-script text-[50px] md:text-[68px] leading-[1.05] text-petal-deep sm:text-[80px]" style={delay(650)}>
            {couple.bride}
          </span>
          <span className="rise block text-[16px] italic text-ink/75" style={delay(750)}>
            {families.bride}
          </span>
          <span className="rise my-2 block font-script text-[40px] leading-none text-gold" style={delay(850)}>
            &amp;
          </span>
          <span className="rise block font-script text-[50px] md:text-[68px] leading-[1.05] text-petal-deep sm:text-[80px]" style={delay(950)}>
            {couple.groom}
          </span>
          <span className="rise block text-[16px] italic text-ink/75" style={delay(1050)}>
            {families.groom}
          </span>
        </h1>

        <div className="rise" style={delay(1200)}>
          <Divider className="mt-3 md:mt-8" />
          <p className="mt-4 md:mt-6 text-[12px] md:text-[13px] font-semibold uppercase tracking-[0.2em] text-petal-deep">{event.dateLabel}</p>
          <p className="mt-1 text-base md:text-lg italic">{event.timeLabel}</p>
          <p className="mt-4 text-[20px] md:text-[22px] leading-snug">{ceremony.name}</p>
          <p className="text-[14px] md:text-[16px] italic text-ink/70">{ceremony.address}</p>
        </div>
      </LaceCard>

      <a
        href="#countdown"
        className="rise absolute bottom-5 left-1/2 flex -translate-x-1/2 flex-col items-center text-[11px] font-semibold uppercase tracking-[0.4em] text-petal"
        style={delay(1600)}
      >
        {copy.hero.scroll}
        <ChevronIcon className="scroll-cue mt-1 size-5" />
      </a>
    </section>
  );
}
