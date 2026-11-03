import { MapPin } from "lucide-react";
import { ADDRESS, MAPS, NAV } from "../data/links";
export default function Footer() {
  return (
    <footer className="footer footer-clean">
      <div className="container">
        <div className="footer-main">
          <div className="footer-identity">
            <MapPin size={28} aria-hidden="true" />
            <div>
              <p className="footer-salon-name">CAROLINA NAILS</p>
              <a href={MAPS} target="_blank" rel="noopener noreferrer">
                {ADDRESS}
              </a>
            </div>
          </div>
          <nav aria-label="Footer navigation">
            {NAV.map(({ name, href }) => (
              <a key={name} href={href}>
                {name}
              </a>
            ))}
          </nav>
        </div>
      </div>
    </footer>
  );
}
