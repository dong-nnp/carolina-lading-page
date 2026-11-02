import { useState } from "react";
import { Plus, Minus, ArrowUpRight } from "lucide-react";
import content from "../data/content.json";
import { BOOKING } from "../data/links";
export default function Services() {
  const [open, setOpen] = useState<string[]>(["MANICURE", "GEL EXTENSIONS"]);
  return (
    <section id="services" className="section services">
      <div className="container services-layout">
        <div className="services-intro">
          <span className="eyebrow">02 / Our Services</span>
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
          {content.groups.map((group, i) => {
            const expanded = open.includes(group.name);
            const id = `service-${i}`;
            return (
              <div
                className={`service-group ${expanded ? "expanded" : ""}`}
                key={group.name}
              >
                <h3>
                  <button
                    aria-expanded={expanded}
                    aria-controls={id}
                    id={`${id}-trigger`}
                    onClick={() =>
                      setOpen((prev) =>
                        expanded
                          ? prev.filter((x) => x !== group.name)
                          : [...prev, group.name],
                      )
                    }
                  >
                    <span className="service-number">0{i + 1}</span>
                    <span>
                      {group.name
                        .toLowerCase()
                        .replace(/\b\w/g, (x) => x.toUpperCase())}
                    </span>
                    {expanded ? <Minus size={19} /> : <Plus size={19} />}
                  </button>
                </h3>
                <div
                  className="service-items"
                  id={id}
                  role="region"
                  aria-labelledby={`${id}-trigger`}
                  hidden={!expanded}
                >
                  {group.items.map((item, j) =>
                    "heading" in item ? (
                      <h4 key={j}>{item.heading}</h4>
                    ) : (
                      <div className="service-row" key={j}>
                        <span>{item.name}</span>
                        <span>{item.price}</span>
                      </div>
                    ),
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
