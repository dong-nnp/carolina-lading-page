import { BookButton, CallButton } from "../components/Actions";
import content from "../data/content.json";
export default function Booking() {
  return (
    <section id="booking" className="booking section">
      <div className="container booking-inner">
        <span className="eyebrow">Our Booking</span>
        <h1>
          Need to make
          <br />
          <em>an appointment?</em>
        </h1>
        <p>{content.appointmentText}</p>
        <div className="booking-actions">
          <BookButton />
          <CallButton label="(843) 851-7766" />
        </div>
      </div>
    </section>
  );
}
