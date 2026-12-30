import { CallButton } from "../components/Actions";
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
        <p>Call us to make an appointment.</p>
        <div className="booking-actions">
          <CallButton label="(843) 851-7766" />
        </div>
      </div>
    </section>
  );
}
