import { ArrowUpRight } from "lucide-react";
import content from "../data/content.json";
export default function Testimonials() {
  return (
    <section id="testimonials" className="section testimonials">
      <div className="container">
        <div className="section-heading">
          <div>
            <span className="eyebrow">04 / Testimonials</span>
            <h1>
              What Our
              <br />
              <em>Clients Say.</em>
            </h1>
          </div>
          <span className="quote-decoration" aria-hidden="true">
            “
          </span>
        </div>
        <div className="testimonials-grid">
          {content.testimonials.map((review) => (
            <figure key={review.name} className="review">
              <span className="review-quote" aria-hidden="true">
                “
              </span>
              <blockquote>{review.quote}</blockquote>
              <figcaption>
                <a href={review.href} target="_blank" rel="noopener noreferrer">
                  {review.name}
                  <ArrowUpRight size={15} aria-hidden="true" />
                </a>
              </figcaption>
              {review.galleryQuote && (
                <details className="review-variant">
                  <summary>Also on our Gallery page</summary>
                  <blockquote>{review.galleryQuote}</blockquote>
                </details>
              )}
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
