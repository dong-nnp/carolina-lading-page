import { ArrowUpRight } from "lucide-react";
import content from "../data/content.json";
export default function About() {
  return (
    <section id="about" className="section about">
      <div className="container about-layout">
        <div className="about-visual">
          <img
            src="/images/about.webp"
            alt="Red and pink detailed nails with heart accents"
            width="1000"
            height="1250"
            loading="lazy"
          />
          <div className="photo-caption">
            <span>CAROLINA NAILS</span>
            <span>Summerville, SC</span>
          </div>
        </div>
        <div className="about-copy">
          <span className="eyebrow">01 / About Us</span>
          <h1>
            The Best Service.
            <br />
            <em>The Best Styles.</em>
          </h1>
          {content.about.map((p, i) => (
            <p key={i}>{p}</p>
          ))}
          <a className="text-link" href="/service">
            Our Services
            <ArrowUpRight size={17} aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
}
