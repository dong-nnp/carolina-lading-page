import { ArrowUpRight } from "lucide-react";
import content from "../data/content.json";
import { BOOKING } from "../data/links";
export default function Services() {
  return (
    <section id="services" className="section services">
      <div className="container services-layout">
        <div className="services-intro">
          <span className="eyebrow">Our Services</span>
          <h1>
            You're a<br />
            <em>beautiful canvas.</em>
          </h1>
          <p>{content.serviceIntro}</p>
          <a
            className="text-link"
            href={BOOKING}
            target="_blank"
            rel="noopener noreferrer"
          >
            Book Now <ArrowUpRight size={17} aria-hidden="true" />
          </a>
          <span className="services-index" aria-hidden="true">
            Manicure · Pedicure · Waxing
          </span>
        </div>
        <div className="service-menu">
          {content.groups.map((group, i) => (
            <section
              className="service-group"
              key={group.name}
              aria-labelledby={`service-${i}-heading`}
            >
              <h2 className="service-heading" id={`service-${i}-heading`}>
                <span className="service-number">0{i + 1}</span>
                <span>
                  {group.name
                    .toLowerCase()
                    .replace(/\b\w/g, (x) => x.toUpperCase())}
                </span>
              </h2>
              <div className="service-items">
                {group.items.map((item, j) =>
                  "heading" in item ? (
                    <h3 key={j}>{item.heading}</h3>
                  ) : (
                    <div className="service-row" key={j}>
                      <span>{item.name}</span>
                      <span>{item.price}</span>
                    </div>
                  ),
                )}
              </div>
            </section>
          ))}
        </div>
      </div>
    </section>
  );
}
