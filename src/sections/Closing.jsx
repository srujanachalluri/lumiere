import { Link } from "react-router-dom";
import Reveal from "../components/Reveal";

export default function Closing() {
  return (
    <>
      <section className="quote">
        <div className="shell">
          <Reveal as="blockquote" className="quote__text">
            “Our guests opened the envelope and gasped. We weren&rsquo;t inviting
            them to a wedding — we were giving them the first moment of it.”
          </Reveal>
          <Reveal delay={0.12} className="quote__cite">
            — Aria &amp; Theodore · Lake Como
          </Reveal>
        </div>
      </section>

      <section className="cta" id="contact">
        <div className="cta__glow" />
        <div className="shell cta__inner">
          <Reveal>
            <p className="eyebrow">Begin</p>
          </Reveal>
          <Reveal delay={0.08} as="h2" className="cta__title">
            Let&rsquo;s compose the
            <br /> invitation they&rsquo;ll <span className="serif-script">keep</span>.
          </Reveal>
          <Reveal delay={0.16} className="cta__actions">
            <Link to="/build" className="btn btn--gold btn--lg">
              Compose Your Invitation
            </Link>
            <p className="cta__note">By appointment · worldwide · responses within 24 hours</p>
          </Reveal>
        </div>
      </section>

      <footer className="footer">
        <div className="shell footer__inner">
          <div className="footer__brand">
            <span className="footer__logo">Lumière</span>
            <p>Couture wedding invitations, composed in three dimensions.</p>
          </div>
          <div className="footer__cols">
            <div>
              <h4>Maison</h4>
              <a href="#atelier">The Atelier</a>
              <a href="#pricing">Collections</a>
              <a href="#contact">Bespoke</a>
            </div>
            <div>
              <h4>Discover</h4>
              <a href="#invitation">The Invitation</a>
              <a href="#venue">The Venue</a>
              <a href="#top">Journal</a>
            </div>
            <div>
              <h4>Contact</h4>
              <a href="#contact">atelier@lumiere.love</a>
              <a href="#contact">Book a call</a>
              <a href="#contact">Instagram</a>
            </div>
          </div>
        </div>
        <div className="shell footer__base">
          <span>© 2026 Lumière Atelier</span>
          <span className="serif-script">Made for the ones who say forever.</span>
        </div>
      </footer>
    </>
  );
}
