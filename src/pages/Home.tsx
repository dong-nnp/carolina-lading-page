import { ArrowUpRight } from "lucide-react";
import { BookButton, CallButton } from "../components/Actions";
import content from "../data/content.json";
export default function Home() {
  return (
    <>
      <section id="home" className="hero">
        <div className="hero-image">
          <img
            src="/images/hero.webp"
            srcSet="/images/hero-small.webp 800w, /images/hero.webp 2400w"
            sizes="100vw"
            alt="Glossy red nails on a black background with red accessories"
            width="2400"
            height="1600"
            fetchPriority="high"
          />
        </div>
        <div className="container hero-inner">
          <div className="hero-copy">
            <span className="eyebrow">
              <span className="red-line" />
              Summerville, South Carolina
            </span>
            <h1>
              CAROLINA
              <br />
              <span>NAILS</span>
              <span className="title-dot">.</span>
            </h1>
            <p className="hero-tagline">
              The Best Service.
              <br />
              <em>The Best Styles.</em>
            </p>
            <div className="hero-actions">
              <BookButton />
              <CallButton />
            </div>
          </div>
          <a className="discover" href="/about">
            <ArrowUpRight size={15} aria-hidden="true" />
            Discover Carolina
          </a>
          <span className="hero-location">1580 Old Trolley Rd, Ste F</span>
        </div>
      </section>
      <div className="service-strip" aria-label="Services">
        <span>Manicure</span>
        <span aria-hidden="true">✦</span>
        <span>Pedicure</span>
        <span aria-hidden="true">✦</span>
        <span>Gel Extensions</span>
        <span aria-hidden="true">✦</span>
        <span>Waxing</span>
      </div>
      <section className="section home-directory">
        <div className="container">
          <span className="eyebrow">CAROLINA NAILS / Summerville, SC</span>
          <div className="home-intro">
            <h2>
              About <em>Us.</em>
            </h2>
            <p>{content.about[0]}</p>
          </div>
          <div className="page-links">
            <a href="/about" className="page-link">
              <img
                src="/images/about.webp"
                alt="Red and pink nails with heart accents"
                loading="lazy"
                width="1000"
                height="1250"
              />
              <span>
                About Us <ArrowUpRight aria-hidden="true" />
              </span>
            </a>
            <a href="/service" className="page-link">
              <img
                src="/images/gallery-8.webp"
                alt="Glossy pink nails"
                loading="lazy"
                width="1000"
                height="1250"
              />
              <span>
                Our Services <ArrowUpRight aria-hidden="true" />
              </span>
            </a>
            <a href="/gallery" className="page-link">
              <img
                src="/images/gallery-1.webp"
                alt="Berry nails with floral details"
                loading="lazy"
                width="1000"
                height="993"
              />
              <span>
                Our Gallery <ArrowUpRight aria-hidden="true" />
              </span>
            </a>
          </div>
          <nav className="home-more" aria-label="Explore Carolina Nails">
            <a className="text-link" href="/testimonials">
              What Our Clients Say <ArrowUpRight size={17} aria-hidden="true" />
            </a>
            <a className="text-link" href="/booking">
              Our Booking <ArrowUpRight size={17} aria-hidden="true" />
            </a>
            <a className="text-link" href="/contact">
              Hours &amp; Appointments{" "}
              <ArrowUpRight size={17} aria-hidden="true" />
            </a>
          </nav>
        </div>
      </section>
    </>
  );
}
