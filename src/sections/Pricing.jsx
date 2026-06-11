import { Link } from "react-router-dom";
import Reveal from "../components/Reveal";

const TIERS = [
  {
    name: "Bijou",
    price: "$490",
    tagline: "An intimate affair",
    features: [
      "One signature 3D scene",
      "Up to 75 guests",
      "Digital RSVP concierge",
      "5 foil typefaces",
    ],
    featured: false,
  },
  {
    name: "Couture",
    price: "$1,200",
    tagline: "The full ceremony",
    features: [
      "All three 3D scenes",
      "Unlimited guests",
      "Guest concierge + seating",
      "Full type studio · 40 faces",
      "50 printed foil suites",
    ],
    featured: true,
  },
  {
    name: "Maison",
    price: "Bespoke",
    tagline: "Without compromise",
    features: [
      "Custom-modelled venue scene",
      "Dedicated design director",
      "On-site photography capture",
      "Heirloom box & wax seal kit",
    ],
    featured: false,
  },
];

export default function Pricing() {
  return (
    <section className="pricing" id="pricing">
      <div className="shell">
        <div className="pricing__head">
          <Reveal>
            <p className="eyebrow">The Collections</p>
          </Reveal>
          <Reveal delay={0.08} as="h2" className="pricing__title">
            Chosen like a ring —<br />
            <span className="serif-script">once</span>, and forever.
          </Reveal>
        </div>

        <div className="pricing__grid">
          {TIERS.map((t, i) => (
            <Reveal
              key={t.name}
              delay={i * 0.1}
              className={`tier ${t.featured ? "tier--featured" : ""}`}
            >
              {t.featured && <span className="tier__ribbon">Most Chosen</span>}
              <p className="tier__name">{t.name}</p>
              <p className="tier__tagline">{t.tagline}</p>
              <p className="tier__price">{t.price}</p>
              <ul className="tier__features">
                {t.features.map((f) => (
                  <li key={f}>
                    <span className="tier__tick">✦</span>
                    {f}
                  </li>
                ))}
              </ul>
              <Link
                to="/build"
                className={`btn ${t.featured ? "btn--gold" : "btn--ghost"} tier__cta`}
              >
                {t.price === "Bespoke" ? "Request an Invitation" : "Begin Yours"}
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
