import { MapPin, Phone, Clock, ArrowUpRight } from "lucide-react";
import { BookButton } from "../components/Actions";
import content from "../data/content.json";
import { ADDRESS, PHONE, MAPS } from "../data/links";
export default function Contact() {
  return (
    <section id="contact" className="section contact">
      <div className="container">
        <div className="contact-layout">
          <div>
            <span className="eyebrow">05 / Contact Us</span>
            <h1>
              Visit <em>Us.</em>
            </h1>
            <h3 className="contact-brand">CAROLINA NAILS</h3>
            <p>{content.contactIntro}</p>
            <address>
              <MapPin size={20} aria-hidden="true" />
              <a href={MAPS} target="_blank" rel="noopener noreferrer">
                {ADDRESS}
              </a>
            </address>
            <a className="contact-phone" href={PHONE}>
              <Phone size={18} aria-hidden="true" />
              (843) 851-7766
            </a>
            <h3 className="hours-heading">
              <Clock size={18} aria-hidden="true" />
              Hours &amp; Appointments
            </h3>
            <dl className="hours">
              <div>
                <dt>Monday–Saturday</dt>
                <dd>9:30 AM–7 PM</dd>
              </div>
              <div>
                <dt>Sunday</dt>
                <dd>11 AM–6 PM</dd>
              </div>
            </dl>
            <div className="contact-buttons">
              <BookButton />
              <a
                className="button button-outline"
                href={MAPS}
                target="_blank"
                rel="noopener noreferrer"
              >
                Get Directions
                <ArrowUpRight size={17} aria-hidden="true" />
              </a>
            </div>
          </div>
          <div className="map-panel">
            <iframe
              src={content.mapEmbed}
              title="Map: 1580 Old Trolley Rd, Ste F, Summerville, SC 29485"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />
            <a
              className="map-link"
              href={MAPS}
              target="_blank"
              rel="noopener noreferrer"
            >
              <MapPin size={17} aria-hidden="true" />
              Summerville, SC <ArrowUpRight size={17} aria-hidden="true" />
            </a>
          </div>
        </div>
        <div className="location-story">
          <span className="eyebrow">Carolina Nails</span>
          <p>{content.locationStory}</p>
        </div>
      </div>
    </section>
  );
}
