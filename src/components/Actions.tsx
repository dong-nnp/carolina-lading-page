import { Phone } from "lucide-react";
import { PHONE } from "../data/links";
export function CallButton({ label = "Call Now" }: { label?: string }) {
  return (
    <a className="button button-outline" href={PHONE}>
      <Phone size={16} aria-hidden="true" />
      {label}
    </a>
  );
}
