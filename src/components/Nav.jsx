import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";

const LINKS = [
  ["The Invitation", "#invitation"],
  ["The Venue", "#venue"],
  ["Atelier", "#atelier"],
  ["Pricing", "#pricing"],
];

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <motion.header
      className={`nav ${scrolled ? "nav--solid" : ""}`}
      initial={{ y: -40, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 1.1, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
    >
      <div className="nav__inner shell">
        <a href="#top" className="nav__logo">
          Lumière
          <span className="nav__logo-mark">✦</span>
        </a>
        <nav className="nav__links">
          {LINKS.map(([label, href]) => (
            <a key={href} href={href}>
              {label}
            </a>
          ))}
        </nav>
        <Link to="/build" className="btn btn--ghost nav__cta">
          Begin Yours
        </Link>
      </div>
    </motion.header>
  );
}
