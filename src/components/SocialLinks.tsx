import {
  ArrowUpRight,
  Facebook,
  Instagram,
  MapPin,
  Music2,
} from "lucide-react";
import { SOCIALS } from "../data/links";
const icons = { Facebook, Instagram, TikTok: Music2, "Google Maps": MapPin };
export default function SocialLinks() {
  return (
    <nav className="social-section" aria-label="Social media">
      <div className="container">
        <div className="socials">
          {SOCIALS.map(({ name, href }) => {
            const Icon = icons[name as keyof typeof icons];
            return (
              <a
                key={name}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={name}
              >
                <span className="social-icon">
                  <Icon size={24} aria-hidden="true" />
                </span>
                <span>{name}</span>
                <ArrowUpRight
                  size={14}
                  className="social-arrow"
                  aria-hidden="true"
                />
              </a>
            );
          })}
        </div>
      </div>
    </nav>
  );
}
