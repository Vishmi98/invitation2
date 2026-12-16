import Image from "next/image";
import { copy } from "@/templates/template_5/content/copy";
import { invitation, mapsEmbedUrl, mapsSearchUrl, telHref } from "@/templates/template_5/content/invitation";
import { googleCalendarUrl } from "@/templates/template_5/lib/calendar";
import { Countdown } from "./Countdown";
import { Gallery } from "./Gallery";
import { MusicButton } from "./MusicButton";
import { RevealObserver } from "./RevealObserver";
import { RsvpForm } from "./RsvpForm";

type NavId = "home" | "story" | "events" | "gallery" | "venue" | "rsvp";

function NavIcon({ id }: { id: NavId }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {id === "home" && <><path d="m3 10 9-7 9 7v10H3z" /><path d="M9 20v-6h6v6" /></>}
      {id === "story" && <path d="M20.8 4.6a5.4 5.4 0 0 0-7.6 0L12 5.8l-1.2-1.2a5.4 5.4 0 0 0-7.6 7.6l1.2 1.2L12 21l7.6-7.6 1.2-1.2a5.4 5.4 0 0 0 0-7.6Z" />}
      {id === "events" && <><rect x="3" y="5" width="18" height="16" rx="2" /><path d="M16 3v4M8 3v4M3 10h18" /></>}
      {id === "gallery" && <><rect x="3" y="3" width="18" height="18" rx="2" /><path d="m3 16 5-5 4 4 3-3 6 6" /><circle cx="8.5" cy="8.5" r="1" /></>}
      {id === "venue" && <><path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z" /><circle cx="12" cy="10" r="2.5" /></>}
      {id === "rsvp" && <><circle cx="12" cy="12" r="9" /><path d="m8 12 2.5 2.5L16 9" /></>}
    </svg>
  );
}

export function Invitation() {
  const { couple, event, schedule, story, venue } = invitation;
  const navItems = [
    ["home", copy.nav.home],
    ["story", copy.nav.story],
    ["events", copy.nav.events],
    ["gallery", copy.nav.gallery],
    ["venue", copy.nav.venue],
    ["rsvp", copy.nav.rsvp],
  ] as const;

  return (
    <>
      <RevealObserver />
      <div className="autumn-mobile-topbar" data-reveal="down">
        <span aria-label={`${couple.bride} and ${couple.groom}`}>{couple.initials}</span>
      </div>
      <header className="autumn-header" data-reveal="down">
        <a
          href="#home"
          className="autumn-header-brand font-display text-xl font-semibold tracking-[0.12em] text-autumn-rust"
          aria-label={`${couple.bride} and ${couple.groom}, home`}
        >
          {couple.initials}
        </a>
        <nav className="autumn-nav" aria-label="Invitation sections">
          {navItems.map(([id, label]) => (
            <a href={`#${id}`} key={id}>
              <NavIcon id={id} />
              <span>{label}</span>
            </a>
          ))}
        </nav>
        <MusicButton />
      </header>

      <main className="autumn-main pb-14">
        <section id="home" className="hero-card scroll-mt-24" aria-labelledby="couple-names">
          <div className="hero-copy" data-reveal>
            <p className="section-kicker">{copy.hero.eyebrow}</p>
            <div className="autumn-rule" aria-hidden="true"><span>✦</span></div>
            <p className="font-display text-lg italic text-autumn-muted">request the pleasure of your company</p>
            <h1 id="couple-names" className="mt-5 text-autumn-rust">
              <span className="block font-display text-[clamp(2.7rem,8vw,5rem)] font-semibold leading-[0.9]">
                {couple.bride}
              </span>
              <span className="mt-3 block font-script text-[3.7rem] leading-[0.9] text-autumn-gold">&amp;</span>
              <span className="block font-display text-[clamp(2.7rem,8vw,5rem)] font-semibold leading-[0.9]">
                {couple.groom}
              </span>
            </h1>
            <p className="mt-5 max-w-md text-lg italic leading-relaxed text-autumn-muted">{copy.hero.request}</p>
            <p className="date-plate mt-7">{event.dateLabel}</p>
            <p className="mt-4 font-label text-[0.6rem] uppercase tracking-[0.18em] text-autumn-muted">
              {venue.name} · Colombo
            </p>
            <div className="mt-8 grid w-full gap-4 border-t border-autumn-rust/15 pt-5 text-center sm:grid-cols-2">
              <p className="text-sm italic text-autumn-muted">
                <span className="mb-1 block font-label text-[0.55rem] not-italic uppercase tracking-[0.16em] text-autumn-terracotta">
                  Daughter of
                </span>
                {couple.brideParents}
              </p>
              <p className="text-sm italic text-autumn-muted">
                <span className="mb-1 block font-label text-[0.55rem] not-italic uppercase tracking-[0.16em] text-autumn-terracotta">
                  Son of
                </span>
                {couple.groomParents}
              </p>
            </div>
          </div>
          <div className="hero-photo" data-reveal="right">
            <Image
              src="/images/placeholders/vvv.png"
              alt={`${couple.bride} and ${couple.groom}`}
              fill
              priority
              sizes="(max-width: 760px) 84vw, 40vw"
              className="object-cover"
            />
            <span className="absolute inset-3 border border-white/60" aria-hidden="true" />
          </div>
        </section>

        <Countdown target={event.start} dateLabel={event.dateLabel} />

        <section id="story" className="story-section scroll-mt-24 py-16 sm:py-24" aria-labelledby="story-title">
          <div className="story-heading mx-auto max-w-3xl text-center" data-reveal>
            <p className="section-kicker">{copy.story.eyebrow}</p>
            <h2 id="story-title" className="section-title">{copy.story.title}</h2>
            <div className="autumn-rule story-rule" aria-hidden="true"><span>✦</span></div>
            <p className="story-intro mx-auto mt-5 max-w-2xl">{story.intro}</p>
          </div>
          <ol className="story-timeline">
            {story.moments.map((moment) => (
              <li className="timeline-item" key={moment.year} data-reveal>
                <span className="timeline-year">{moment.year}</span>
                <div className="paper-card story-card">
                  <h3 className="font-display text-2xl font-semibold text-autumn-rust">{moment.title}</h3>
                  <p className="mt-2 text-base leading-relaxed text-autumn-muted">{moment.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </section>

        <section id="events" className="scroll-mt-24 py-14 sm:py-20" aria-labelledby="events-title">
          <div className="paper-card mx-auto max-w-4xl p-6 sm:p-10">
            <div className="text-center" data-reveal>
              <p className="section-kicker">{copy.events.eyebrow}</p>
              <h2 id="events-title" className="section-title">{copy.events.title}</h2>
            </div>
            <ol className="mt-7">
              {schedule.map((item) => (
                <li className="event-card" key={`${item.time}-${item.title}`} data-reveal>
                  <time className="event-time pt-1">{item.time}</time>
                  <div>
                    <h3 className="font-display text-2xl font-semibold text-autumn-ink">{item.title}</h3>
                    <p className="mt-1 text-autumn-rust">{item.place}</p>
                    <p className="mt-1 text-sm italic text-autumn-muted">{item.note}</p>
                  </div>
                </li>
              ))}
            </ol>
            <div className="mt-8 flex flex-wrap justify-center gap-3" data-reveal>
              <a className="autumn-button" href={googleCalendarUrl()} target="_blank" rel="noreferrer">
                {copy.events.google}
              </a>
              <a className="autumn-button autumn-button--outline" href="/templates/template_5/wedding.ics">
                {copy.events.apple}
              </a>
            </div>
          </div>
        </section>

        <section id="gallery" className="scroll-mt-24 py-16 sm:py-24" aria-labelledby="gallery-title">
          <div className="text-center">
            <p className="section-kicker">{copy.gallery.eyebrow}</p>
            <h2 id="gallery-title" className="section-title">{copy.gallery.title}</h2>
            <p className="mt-3 text-base italic text-autumn-muted">A few frames from a story still unfolding.</p>
          </div>
          <Gallery photos={invitation.photos} />
        </section>

        <section id="venue" className="scroll-mt-24 py-14 sm:py-20" aria-labelledby="venue-title">
          <div className="paper-card overflow-hidden" data-reveal>
            <div className="grid md:grid-cols-[0.8fr_1.2fr]">
              <div className="p-6 sm:p-10">
                <p className="section-kicker">{copy.venue.eyebrow}</p>
                <h2 id="venue-title" className="section-title">{copy.venue.title}</h2>
                <div className="mt-7 border-t border-autumn-rust/20 pt-5">
                  <p className="font-label text-[0.58rem] uppercase tracking-[0.18em] text-autumn-terracotta">The venue</p>
                  <h3 className="mt-2 font-display text-2xl font-semibold text-autumn-ink">{venue.name}</h3>
                  <p className="mt-2 text-base leading-relaxed text-autumn-muted">{venue.address}</p>
                  <a
                    className="autumn-button autumn-button--outline mt-6"
                    href={mapsSearchUrl(venue.mapQuery)}
                    target="_blank"
                    rel="noreferrer"
                  >
                    {copy.venue.directions}
                  </a>
                </div>
              </div>
              <iframe
                className="venue-map w-full"
                src={mapsEmbedUrl(venue.mapQuery)}
                title={copy.venue.map}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>
        </section>

        <section id="rsvp" className="scroll-mt-24 py-16 sm:py-24" aria-labelledby="rsvp-title">
          <div className="mx-auto max-w-2xl">
            <div className="text-center" data-reveal>
              <p className="section-kicker">{copy.rsvp.eyebrow}</p>
              <h2 id="rsvp-title" className="section-title">{copy.rsvp.title}</h2>
              <p className="mx-auto mt-4 max-w-xl text-lg italic text-autumn-muted">{copy.rsvp.intro}</p>
              <p className="mt-3 font-label text-[0.58rem] uppercase tracking-[0.14em] text-autumn-rust">
                {copy.rsvp.by} {invitation.rsvp.deadline}
              </p>
            </div>
            <div className="paper-card mt-8 p-6 sm:p-10" data-reveal>
              <RsvpForm />
            </div>
          </div>
        </section>
      </main>

      <footer className="autumn-footer px-5 py-14 text-center" data-reveal>
        <p className="font-label text-[0.58rem] uppercase tracking-[0.2em] text-autumn-clay">{copy.footer.line}</p>
        <p className="mt-4 font-script text-4xl">{copy.footer.signoff}</p>
        <p className="mt-6 flex justify-center gap-5 font-label text-[0.58rem] uppercase tracking-[0.12em]">
          <a className="underline decoration-white/40 underline-offset-4" href={telHref(invitation.contacts.bride)}>
            Call Anjali
          </a>
          <a className="underline decoration-white/40 underline-offset-4" href={telHref(invitation.contacts.groom)}>
            Call Ravin
          </a>
        </p>
        <p className="mt-8 text-xs text-white/60">{event.shortDate}</p>
      </footer>
    </>
  );
}
