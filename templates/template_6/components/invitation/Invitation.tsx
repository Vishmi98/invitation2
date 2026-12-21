import Image from "next/image";
import { invitation, mapsUrl } from "@/templates/template_6/content/invitation";
import { googleCalendarUrl } from "@/templates/template_6/lib/calendar";
import { MusicButton } from "./MusicButton";
import { RevealObserver } from "./RevealObserver";
import { RsvpForm } from "./RsvpForm";

export function Invitation() {
  return (
    <>
      <RevealObserver />
      <main className="forest-page">
        <section className="forest-hero" aria-labelledby="couple-title">
          <div className="forest-hero__image">
            <Image
              src="/images/placeholders/aaa.png"
              alt={`${invitation.couple.bride} and ${invitation.couple.groom}`}
              fill
              priority
              sizes="(max-width: 760px) 100vw, 50vw"
            />
          </div>
          <div className="forest-hero__copy" data-reveal>
            <p className="forest-kicker">Together with their families</p>
            <div className="forest-ornament" aria-hidden="true"><span>✦</span></div>
            <h1 id="couple-title">
              <span>{invitation.couple.bride}</span>
              <i>&amp;</i>
              <span>{invitation.couple.groom}</span>
            </h1>
            <p className="forest-hero__request">request the pleasure of your company at the celebration of their marriage</p>
            <p className="forest-hero__date">{invitation.event.date}</p>
            <p className="forest-hero__time">{invitation.event.time} · {invitation.venue.name}</p>
          </div>
        </section>

        <section className="forest-proposal forest-section" data-reveal aria-labelledby="proposal-title">
          <p className="forest-kicker">The proposal</p>
          <h2 id="proposal-title">A beautiful beginning</h2>
          <p>{invitation.story}</p>
          <div className="forest-proposal__photo">
            <Image src="/images/placeholders/ccc.png" alt="The couple's proposal story" fill sizes="(max-width: 760px) 90vw, 42vw" />
          </div>
        </section>

        <section className="forest-save forest-section" data-reveal aria-labelledby="save-title">
          <div className="forest-save__copy">
            <p className="forest-kicker">Save the date</p>
            <h2 id="save-title">A day for love</h2>
            <p>{invitation.event.date}</p>
            <p>{invitation.event.time}</p>
          </div>
          <div className="forest-save__photo">
            <Image src="/images/placeholders/bbb.png" alt="Emily and James" fill sizes="(max-width: 760px) 86vw, 38vw" />
          </div>
        </section>

        <section className="forest-story forest-section" data-reveal aria-labelledby="story-title">
          <p className="forest-kicker">Our story</p>
          <h2 id="story-title">The moments that brought us here</h2>
          <p>One rainy afternoon became a first hello. A shared journey became a favourite place. And one heartfelt question became a forever.</p>
          <div className="forest-story__grid">
            {invitation.gallery.slice(0, 4).map((photo, index) => (
              <div key={photo.src} className={`forest-story__photo forest-story__photo--${index + 1}`}>
                <Image src={photo.src} alt={photo.alt} fill sizes="(max-width: 760px) 48vw, 24vw" />
              </div>
            ))}
          </div>
        </section>

        <section className="forest-schedule forest-section" data-reveal aria-labelledby="schedule-title">
          <p className="forest-kicker">The wedding day</p>
          <h2 id="schedule-title">Wedding Day Timeline</h2>
          <ol>
            {invitation.schedule.map((item, index) => (
              <li key={item.title}>
                <span>{String(index + 1).padStart(2, "0")}</span>
                <time>{item.time}</time>
                <div>
                  <h3>{item.title}</h3>
                  <p>{item.note}</p>
                </div>
              </li>
            ))}
          </ol>
          <div className="forest-schedule__actions">
            <a href={googleCalendarUrl()} target="_blank" rel="noreferrer">Add to calendar</a>
            <a href="/templates/template_6/wedding.ics">Download .ics</a>
          </div>
        </section>

        <section className="forest-dress forest-section" data-reveal aria-labelledby="dress-title">
          <p className="forest-kicker">Dress code</p>
          <h2 id="dress-title">Garden Formal</h2>
          <p>Soft florals, warm neutrals and elegant evening tones are welcome. Please leave the white for the bride.</p>
          <div className="forest-dress__swatches" aria-label="Suggested colour palette">
            <span /><span /><span /><span /><span />
          </div>
        </section>

        <section className="forest-gallery forest-section" data-reveal aria-labelledby="gallery-title">
          <p className="forest-kicker">The two of us</p>
          <h2 id="gallery-title">Little moments</h2>
          <div className="forest-gallery__grid">
            {invitation.gallery.map((photo) => (
              <div key={photo.src}>
                <Image src={photo.src} alt={photo.alt} fill sizes="(max-width: 760px) 50vw, 28vw" />
              </div>
            ))}
          </div>
        </section>

        <section className="forest-details forest-section" data-reveal aria-labelledby="details-title">
          <p className="forest-kicker">The details</p>
          <h2 id="details-title">A few notes for the day</h2>
          <div>
            <h3>Reception</h3>
            <p>Dinner and dancing will follow the ceremony in The Glasshouse.</p>
          </div>
          <div>
            <h3>Travel</h3>
            <p>Shuttle buses depart from The Lake Hotel at 3:15 PM.</p>
          </div>
          <div>
            <h3>Children</h3>
            <p>We love your little ones, but have chosen an adults-only celebration.</p>
          </div>
        </section>

        <section className="forest-venue forest-section" data-reveal aria-labelledby="venue-title">
          <div className="forest-venue__copy">
            <p className="forest-kicker">Meet us here</p>
            <h2 id="venue-title">{invitation.venue.name}</h2>
            <p>{invitation.venue.address}</p>
            <a href={mapsUrl(invitation.venue.mapQuery)} target="_blank" rel="noreferrer">Get directions</a>
          </div>
          <div className="forest-venue__photo">
            <Image src="/images/placeholders/ddd.png" alt={invitation.venue.name} fill sizes="(max-width: 760px) 90vw, 46vw" />
          </div>
        </section>

        <section className="forest-rsvp forest-section" data-reveal aria-labelledby="rsvp-title">
          <p className="forest-kicker">Kindly reply</p>
          <h2 id="rsvp-title">Will you join us?</h2>
          <p>Please reply by {invitation.rsvp.deadline}. We hope to celebrate with you.</p>
          <RsvpForm />
        </section>
      </main>

      <footer className="forest-footer">
        <p>Thank you for being part of our story</p>
        <strong>{invitation.couple.bride} &amp; {invitation.couple.groom}</strong>
        <span>{invitation.event.shortDate}</span>
      </footer>
      <MusicButton />
    </>
  );
}
