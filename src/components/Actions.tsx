import { ArrowUpRight, Phone } from "lucide-react";
import { BOOKING, PHONE } from "../data/links";
export function BookButton({
  label = "Book Now",
  className = "",
}: {
  label?: string;
  className?: string;
}) {
  return (
    <a
      className={`button button-primary ${className}`}
      href={BOOKING}
      target="_blank"
      rel="noopener noreferrer"
    >
      {label}
      <ArrowUpRight size={17} aria-hidden="true" />
    </a>
  );
}
export function CallButton({ label = "Call Now" }: { label?: string }) {
  return (
    <a className="button button-outline" href={PHONE}>
      <Phone size={16} aria-hidden="true" />
      {label}
    </a>
  );
}
