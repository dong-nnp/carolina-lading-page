import { ArrowUpRight, Instagram, Facebook, MapPin } from "lucide-react";
import { ADDRESS, PHONE, MAPS, SOCIALS, NAV } from "../data/links";
export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-main">
          <a
            href="/home"
            className="footer-brand"
            aria-label="Carolina Nails home"
          >
            <img
              src="/images/carolina-logo.png"
              alt="CAROLINA NAILS"
              width="88"
              height="88"
              loading="lazy"
            />
          </a>
          <div className="footer-info">
            <p>CAROLINA NAILS SUMMERVILLE, SC 29485</p>
            <a href={MAPS} target="_blank" rel="noopener noreferrer">
              {ADDRESS}
            </a>
            <p>
              Call or text to book an appointment:{" "}
              <a href={PHONE}>(843) 851-7766</a>
            </p>
          </div>
          <nav aria-label="Footer navigation">
            {NAV.map(({ name, href }) => (
              <a key={name} href={href}>
                {name}
              </a>
            ))}
          </nav>
        </div>
        <div className="footer-bottom">
          <p>CAROLINA NAILS</p>
          <div className="socials">
            {SOCIALS.map((s) => (
              <a
                key={s.name}
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={s.name}
              >
                {s.name === "Instagram" ? (
                  <Instagram size={16} aria-hidden="true" />
                ) : s.name === "Facebook" ? (
                  <Facebook size={16} aria-hidden="true" />
                ) : s.name === "Google Maps" ? (
                  <MapPin size={16} aria-hidden="true" />
                ) : null}
                {s.name}
                <ArrowUpRight size={13} aria-hidden="true" />
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
