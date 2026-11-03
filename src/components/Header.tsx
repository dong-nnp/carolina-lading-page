import { useEffect, useRef, useState } from "react";
import { Menu, X } from "lucide-react";
import { NAV } from "../data/links";
export default function Header() {
  const [open, setOpen] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (e.key === "Escape" && open) {
        setOpen(false);
        toggle.current?.focus();
      }
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [open]);
  return (
    <header className="header">
      <div className="header-inner">
        <a
          className="brand"
          href="/home"
          aria-label="Carolina Nails home"
          onClick={() => setOpen(false)}
        >
          <img
            src="/images/carolina-logo-transparent.webp"
            alt="CAROLINA NAILS"
            width="80"
            height="80"
          />
        </a>
        <nav
          id="main-nav"
          aria-label="Main navigation"
          className={open ? "navigation is-open" : "navigation"}
        >
          {NAV.map(({ name, href }) => (
            <a
              key={name}
              href={href}
              aria-current={
                (window.location.pathname.replace(/\/$/, "") || "/home") ===
                  href ||
                (href === "/service" &&
                  window.location.pathname.startsWith("/services"))
                  ? "page"
                  : undefined
              }
              onClick={() => setOpen(false)}
            >
              {name}
            </a>
          ))}
        </nav>
        <div className="header-actions">
          <button
            ref={toggle}
            className="menu-toggle"
            aria-expanded={open}
            aria-controls="main-nav"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen(!open)}
          >
            {open ? <X /> : <Menu />}
          </button>
        </div>
      </div>
    </header>
  );
}
