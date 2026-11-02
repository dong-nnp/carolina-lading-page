import { useEffect, useRef, useState } from "react";
import { ArrowDownRight, ArrowLeft, ArrowRight, Plus, X } from "lucide-react";
const images = [
  {
    src: "/images/gallery-1.webp",
    alt: "Berry nails with floral and sparkling details",
  },
  {
    src: "/images/gallery-2.webp",
    alt: "Glossy dark brown nails against a knit sleeve",
  },
  { src: "/images/gallery-3.webp", alt: "Black nails with detailed nail art" },
  {
    src: "/images/gallery-4.webp",
    alt: "Soft pink and white nails with floral details",
  },
  {
    src: "/images/gallery-5.webp",
    alt: "Pale pink nails with delicate accents",
  },
  {
    src: "/images/gallery-6.webp",
    alt: "Lavender nails with curved white details",
  },
  { src: "/images/gallery-7.webp", alt: "Nude nails with red accents" },
  {
    src: "/images/gallery-8.webp",
    alt: "Glossy pink nails against a knit sleeve",
  },
];
export default function Gallery() {
  const [index, setIndex] = useState<number | null>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const opener = useRef<HTMLButtonElement | null>(null);
  const close = () => {
    dialog.current?.close();
    setIndex(null);
    opener.current?.focus();
  };
  useEffect(() => {
    if (index !== null && !dialog.current?.open) dialog.current?.showModal();
    document.body.classList.toggle("lightbox-open", index !== null);
    return () => document.body.classList.remove("lightbox-open");
  }, [index]);
  return (
    <section id="gallery" className="section gallery">
      <div className="container">
        <div className="section-heading">
          <div>
            <span className="eyebrow">03 / Photo Gallery</span>
            <h1>
              Our <em>Styles.</em>
            </h1>
          </div>
          <span className="gallery-note">
            Recent Designs <ArrowDownRight size={28} aria-hidden="true" />
          </span>
        </div>
        <div className="gallery-grid">
          {images.map((img, i) => (
            <button
              key={img.src}
              className="gallery-item"
              aria-label={`Open gallery image ${i + 1}: ${img.alt}`}
              onClick={(e) => {
                opener.current = e.currentTarget;
                setIndex(i);
              }}
            >
              <img
                src={img.src}
                alt={img.alt}
                width="750"
                height="900"
                loading="lazy"
              />
              <span className="gallery-zoom">
                <Plus size={22} aria-hidden="true" />
              </span>
              <span className="image-number" aria-hidden="true">
                0{i + 1}
              </span>
            </button>
          ))}
        </div>
        <dialog
          className="lightbox"
          ref={dialog}
          aria-label="Nail photo gallery"
          onCancel={(e) => {
            e.preventDefault();
            close();
          }}
          onClick={(e) => {
            if (e.target === e.currentTarget) close();
          }}
          onKeyDown={(e) => {
            if (e.key === "ArrowRight") {
              e.preventDefault();
              setIndex((i) => (i! + 1) % images.length);
            }
            if (e.key === "ArrowLeft") {
              e.preventDefault();
              setIndex((i) => (i! + images.length - 1) % images.length);
            }
          }}
        >
          {index !== null && (
            <div className="lightbox-content">
              <button
                autoFocus
                className="lightbox-close icon-button"
                aria-label="Close image"
                onClick={close}
              >
                <X />
              </button>
              <img src={images[index].src} alt={images[index].alt} />
              <div className="lightbox-controls">
                <button
                  className="icon-button"
                  aria-label="Previous image"
                  onClick={() =>
                    setIndex((index + images.length - 1) % images.length)
                  }
                >
                  <ArrowLeft />
                </button>
                <span aria-live="polite">
                  {index + 1} / {images.length}
                </span>
                <button
                  className="icon-button"
                  aria-label="Next image"
                  onClick={() => setIndex((index + 1) % images.length)}
                >
                  <ArrowRight />
                </button>
              </div>
            </div>
          )}
        </dialog>
      </div>
    </section>
  );
}
