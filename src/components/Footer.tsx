import { ArrowUpRight, Instagram, Facebook, MapPin } from "lucide-react";
import { ADDRESS, MAPS, SOCIALS, NAV } from "../data/links";
export default function Footer() {
  return (
    <footer className="footer footer-clean">
      <div className="container">
        <div className="footer-main">
          <div className="footer-info">
            <a href={MAPS} target="_blank" rel="noopener noreferrer">
              {ADDRESS}
            </a>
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
                  <Instagram size={20} aria-hidden="true" />
                ) : s.name === "Facebook" ? (
                  <Facebook size={20} aria-hidden="true" />
                ) : s.name === "Google Maps" ? (
                  <MapPin size={20} aria-hidden="true" />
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
