import Image from "next/image";
import { invitation, mapsUrl } from "@/templates/template_7/content/invitation";
import { googleCalendarUrl } from "@/templates/template_7/lib/calendar";
import {
  CrestIllustration,
  RingsIllustration,
  TimelineIcon,
} from "@/templates/template_7/components/ornaments/Illustrations";
import { CalendarCard } from "./CalendarCard";
import { Countdown } from "./Countdown";
import { MusicButton } from "./MusicButton";
import { RevealObserver } from "./RevealObserver";
import { RsvpForm } from "./RsvpForm";

export function Invitation() {
  return (
    <>
      <RevealObserver />
      <div className="crimson-shell">
        <main className="crimson-page">
          {/* 1. HERO: Ornate Burgundy Baroque Frame on Embossed Ivory Damask (template_7/2.png) */}
          <section className="crimson-hero" aria-labelledby="crimson-couple-title">
            <Image
              src="/images/template_7/2.png"
              alt=""
              fill
              priority
              sizes="(max-width: 540px) 100vw, 540px"
              className="crimson-hero__bg"
            />
            <div className="crimson-hero__content">
              <p className="crimson-hero__eyebrow">We are getting married</p>
              <h1 id="crimson-couple-title" className="crimson-hero__names">
                <span>{invitation.couple.bride}</span>
                <i>&amp;</i>
                <span>{invitation.couple.groom}</span>
              </h1>
              <div className="crimson-hero__divider" aria-hidden="true">
                <span />
              </div>
              <p className="crimson-hero__date">{invitation.event.shortDate}</p>
              <p className="crimson-hero__venue">
                {invitation.venue.name}
                <br />
                {invitation.venue.city}
              </p>
            </div>
          </section>

          {/* 2. DEEP BURGUNDY COUNTDOWN BAND */}
          <Countdown target={invitation.event.start} />

          {/* 3. LACE BORDER + NOTE + ENGRAVED CANDELABRA (template_7/3.png) */}
          <section className="crimson-note" aria-labelledby="crimson-note-title" data-reveal>
            <Image
              src="/images/template_7/3.png"
              alt=""
              fill
              sizes="(max-width: 540px) 100vw, 540px"
              className="crimson-note__bg"
            />
            <div className="crimson-note__content">
              <p className="crimson-kicker">{invitation.note.eyebrow}</p>
              <h2 id="crimson-note-title" className="crimson-script-heading">
                {invitation.note.heading}
              </h2>
              <p className="crimson-note__body">{invitation.note.body}</p>
              <p className="crimson-note__signature">{invitation.note.signature}</p>
            </div>
          </section>

          {/* 4. SAVE THE DATE & OCTOBER CALENDAR */}
          <section className="crimson-save" aria-labelledby="crimson-save-title" data-reveal>
            <p className="crimson-kicker">Save the date</p>
            <h2 id="crimson-save-title" className="crimson-script-heading">
              Mark Your Calendar
            </h2>
            <p className="crimson-body-text">
              We would be honoured to share the joy of this special day with you. Please save the
              date and let us know if you can join us in celebrating our love.
            </p>

            <CalendarCard
              monthLabel={invitation.event.monthLabel}
              year={invitation.event.year}
              monthIndex={invitation.event.monthIndex}
              dayOfMonth={invitation.event.dayOfMonth}
            />

            <div className="crimson-save__actions">
              <a href="#rsvp" className="crimson-btn crimson-btn--solid">
                Confirm attendance
              </a>
              <a
                href={googleCalendarUrl()}
                target="_blank"
                rel="noreferrer"
                className="crimson-btn crimson-btn--outline"
              >
                Add to calendar
              </a>
            </div>
            <a href="/templates/template_7/wedding.ics" className="crimson-save__ics">
              Download calendar invite (.ics)
            </a>
          </section>

          {/* 5. OUR STORY + INTERLOCKING RINGS + MONOCHROME OVAL PORTRAIT */}
          <section className="crimson-story" aria-labelledby="crimson-story-title" data-reveal>
            <RingsIllustration className="crimson-story__rings" />
            <p className="crimson-kicker">{invitation.story.eyebrow}</p>
            <h2 id="crimson-story-title" className="crimson-script-heading">
              {invitation.story.heading}
            </h2>
            <div className="crimson-story__prose">
              {invitation.story.paragraphs.map((text, index) => (
                <p key={index}>{text}</p>
              ))}
            </div>

            <figure className="crimson-portrait">
              <div className="crimson-portrait__lace" aria-hidden="true" />
              <div className="crimson-portrait__mat">
                <div className="crimson-portrait__oval">
                  <Image
                    src={invitation.story.portrait.src}
                    alt={invitation.story.portrait.alt}
                    fill
                    sizes="(max-width: 540px) 72vw, 320px"
                    className="crimson-portrait__img"
                  />
                </div>
              </div>
            </figure>
          </section>

          {/* 6. BURGUNDY VELVET + SCALLOPED CREAM DOILY (DRESS CODE & VENUE) */}
          <section className="crimson-doily-section" aria-labelledby="crimson-details-title" data-reveal>
            <div className="crimson-doily">
              <div className="crimson-doily__inner">
                <CrestIllustration className="crimson-doily__crest" />
                <p className="crimson-kicker">Dress code</p>
                <h2 id="crimson-details-title" className="crimson-doily__heading">
                  {invitation.dressCode.title}
                </h2>
                <p className="crimson-doily__text">{invitation.dressCode.note}</p>
                <div className="crimson-swatches" aria-label="Suggested wedding palette">
                  {invitation.dressCode.swatches.map((color) => (
                    <span key={color} style={{ backgroundColor: color }} />
                  ))}
                </div>

                <div className="crimson-doily__rule" aria-hidden="true">
                  <span />
                </div>

                <p className="crimson-kicker">Venue</p>
                <h3 className="crimson-doily__venue">{invitation.venue.name}</h3>
                <p className="crimson-doily__text">{invitation.venue.address}</p>
                <a
                  href={mapsUrl(invitation.venue.mapQuery)}
                  target="_blank"
                  rel="noreferrer"
                  className="crimson-btn crimson-btn--outline crimson-doily__map"
                >
                  View location
                </a>
              </div>
            </div>
          </section>

          {/* 7. VERTICAL ENGRAVED TIMELINE */}
          <section className="crimson-timeline" aria-labelledby="crimson-timeline-title" data-reveal>
            <p className="crimson-kicker">The day</p>
            <h2 id="crimson-timeline-title" className="crimson-script-heading">
              Wedding Planning
            </h2>
            <ol className="crimson-timeline__list">
              {invitation.schedule.map((item) => (
                <li key={item.title} className="crimson-timeline__item">
                  <TimelineIcon icon={item.icon} className="crimson-timeline__icon" />
                  <time className="crimson-timeline__time">{item.time}</time>
                  <h3 className="crimson-timeline__title">{item.title}</h3>
                  <p className="crimson-timeline__note">{item.note}</p>
                </li>
              ))}
            </ol>
          </section>

          {/* 8. STRIPED VINTAGE RSVP CARD */}
          <section id="rsvp" className="crimson-rsvp-section" aria-labelledby="crimson-rsvp-title" data-reveal>
            <div className="crimson-rsvp-card">
              <div className="crimson-rsvp-card__inner">
                <p className="crimson-kicker">Kindly reply</p>
                <h2 id="crimson-rsvp-title" className="crimson-script-heading">
                  Confirm Attendance
                </h2>
                <p className="crimson-rsvp-card__deadline">
                  Please reply by {invitation.rsvp.deadline}. We cannot wait to celebrate with you.
                </p>
                <RsvpForm />
              </div>
            </div>
          </section>

          {/* 9. BURGUNDY FOOTER */}
          <footer className="crimson-footer">
            <p className="crimson-footer__eyebrow">With all our love</p>
            <strong className="crimson-footer__names">
              {invitation.couple.bride} &amp; {invitation.couple.groom}
            </strong>
            <span className="crimson-footer__date">{invitation.event.shortDate}</span>
          </footer>
        </main>
      </div>
      <MusicButton />
    </>
  );
}
