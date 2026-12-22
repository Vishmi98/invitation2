import Image from "next/image";
import { invitation, mapsUrl } from "@/templates/template_8/content/invitation";
import { googleCalendarUrl } from "@/templates/template_8/lib/calendar";
import { RsvpForm } from "./RsvpForm";

export function Invitation() {
  return (
    <main className="editorial-page">
      <section className="editorial-hero" aria-labelledby="editorial-couple">
        <div className="editorial-hero__photo">
          <Image src="/images/placeholders/fff.png" alt={`${invitation.couple.bride} and ${invitation.couple.groom}`} fill priority sizes="(max-width: 560px) 100vw, 560px" />
        </div>
        <div className="editorial-hero__card">
          <p>With joy in their hearts</p>
          <h1 id="editorial-couple">
            {invitation.couple.bride}
            <i>&amp;</i>
            {invitation.couple.groom}
          </h1>
          <span>{invitation.event.date}</span>
          <span>{invitation.venue.name}</span>
        </div>
      </section>

      <section className="editorial-note" aria-labelledby="editorial-note-title">
        <p className="editorial-kicker">The wedding</p>
        <h2 id="editorial-note-title">{invitation.note.heading}</h2>
        <p>{invitation.note.body}</p>
        <div className="editorial-monogram" aria-hidden="true">L<span>&amp;</span>D</div>
      </section>

      <section className="editorial-schedule" aria-labelledby="editorial-schedule-title">
        <div className="editorial-schedule__heading">
          <p className="editorial-kicker">The day</p>
          <h2 id="editorial-schedule-title">Wedding schedule</h2>
        </div>
        <ol>
          {invitation.schedule.map((item) => (
            <li key={item.title}>
              <time>{item.time}</time>
              <div>
                <h3>{item.title}</h3>
                <p>{item.note}</p>
              </div>
            </li>
          ))}
        </ol>
      </section>

      <section className="editorial-countdown" aria-label="Wedding date">
        <p>Our wedding day</p>
        <strong>{invitation.event.shortDate}</strong>
        <span>We cannot wait to celebrate with you</span>
      </section>

      <section className="editorial-story" aria-labelledby="editorial-story-title">
        <div className="editorial-story__copy">
          <p className="editorial-kicker">A few words</p>
          <h2 id="editorial-story-title">{invitation.story.heading}</h2>
          <p>{invitation.story.body}</p>
        </div>
        <div className="editorial-story__photo">
          <Image src="/images/placeholders/ddd.png" alt="A quiet moment from the couple's story" fill sizes="(max-width: 560px) 86vw, 460px" />
        </div>
      </section>

      <section className="editorial-details" aria-labelledby="editorial-details-title">
        <div className="editorial-details__heading">
          <p className="editorial-kicker">Good to know</p>
          <h2 id="editorial-details-title">The details</h2>
        </div>
        <div className="editorial-details__grid">
          {invitation.details.map((detail) => (
            <article key={detail.title}>
              <h3>{detail.title}</h3>
              <p>{detail.body}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="editorial-dress" aria-labelledby="editorial-dress-title">
        <p className="editorial-kicker">Dress code</p>
        <h2 id="editorial-dress-title">{invitation.dressCode.title}</h2>
        <p>{invitation.dressCode.note}</p>
        <div className="editorial-dress__swatches" aria-label="Suggested wedding palette">
          {invitation.dressCode.swatches.map((color) => <span key={color} style={{ backgroundColor: color }} />)}
        </div>
      </section>

      <section className="editorial-rsvp" aria-labelledby="editorial-rsvp-title">
        <p className="editorial-kicker">Kindly reply</p>
        <h2 id="editorial-rsvp-title">RSVP</h2>
        <p>Please reply by {invitation.rsvp.deadline}. We hope you can join us.</p>
        <RsvpForm />
      </section>

      <section className="editorial-venue" aria-labelledby="editorial-venue-title">
        <p className="editorial-kicker">Meet us here</p>
        <h2 id="editorial-venue-title">{invitation.venue.name}</h2>
        <p>{invitation.venue.address}</p>
        <div className="editorial-venue__actions">
          <a href={mapsUrl(invitation.venue.mapQuery)} target="_blank" rel="noreferrer">View location</a>
          <a href={googleCalendarUrl()} target="_blank" rel="noreferrer">Add to calendar</a>
          <a href="/templates/template_8/wedding.ics">Download .ics</a>
        </div>
      </section>

      <footer className="editorial-footer">
        <p>Thank you</p>
        <strong>{invitation.couple.bride} &amp; {invitation.couple.groom}</strong>
        <span>{invitation.event.shortDate}</span>
      </footer>
    </main>
  );
}
