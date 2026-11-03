import Header from "./components/Header";
import Footer from "./components/Footer";
import SocialLinks from "./components/SocialLinks";
import { CallButton } from "./components/Actions";
import { BOOKING } from "./data/links";
import Home from "./pages/Home";
import About from "./pages/About";
import Services from "./components/Services";
import Gallery from "./components/Gallery";
import Testimonials from "./pages/Testimonials";
import Booking from "./pages/Booking";
import Contact from "./pages/Contact";
const pages = {
  home: Home,
  about: About,
  service: Services,
  services: Services,
  gallery: Gallery,
  testimonials: Testimonials,
  booking: Booking,
  contact: Contact,
};
export default function App() {
  const path = window.location.pathname.replace(/^\/+|\/+$/g, "") || "home";
  const Page = pages[path as keyof typeof pages];
  return (
    <>
      <a className="skip-link" href="#main">
        Skip to main content
      </a>
      <Header />
      <main
        id="main"
        className={path === "home" ? "home-page" : "page-content"}
      >
        {Page ? (
          <Page />
        ) : (
          <section className="section">
            <div className="container">
              <h1>Page not found.</h1>
              <a className="text-link" href="/home">
                Return Home
              </a>
            </div>
          </section>
        )}
        <SocialLinks />
      </main>
      <Footer />
      <div className="mobile-actions" aria-label="Quick actions">
        <CallButton label="Call" />
        <a
          className="mobile-booking"
          href={BOOKING}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Booking Now"
        >
          <span>
            Booking
            <br />
            Now
          </span>
        </a>
      </div>
    </>
  );
}
