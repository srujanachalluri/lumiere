import Reveal from "../components/Reveal";

const FEATURES = [
  {
    no: "01",
    title: "Living 3D Invitations",
    body: "Real-time WebGL scenes — envelopes that unseal, rings that turn, venues you fly through — delivered to any phone, no app required.",
  },
  {
    no: "02",
    title: "Gold-Leaf Type Studio",
    body: "Set your names in foil, letterpress, or hand-script. Forty curated typefaces, kerned to perfection by our atelier.",
  },
  {
    no: "03",
    title: "Guest Concierge",
    body: "RSVPs, dietary notes, travel and seating — collected through the invitation itself and synced to a private dashboard.",
  },
  {
    no: "04",
    title: "Heirloom Keepsake",
    body: "Each design is pressed into a printed, foil-stamped suite on cotton stock — the digital made tangible, kept for a lifetime.",
  },
];

export default function Atelier() {
  return (
    <section className="atelier" id="atelier">
      <div className="shell">
        <div className="atelier__head">
          <Reveal>
            <p className="eyebrow">The Atelier</p>
          </Reveal>
          <Reveal delay={0.08} as="h2" className="atelier__title">
            Everything an invitation
            <br /> was always meant to be.
          </Reveal>
        </div>

        <div className="atelier__grid">
          {FEATURES.map((f, i) => (
            <Reveal key={f.no} delay={i * 0.08} className="feature">
              <span className="feature__no">{f.no}</span>
              <h3 className="feature__title">{f.title}</h3>
              <p className="feature__body">{f.body}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
