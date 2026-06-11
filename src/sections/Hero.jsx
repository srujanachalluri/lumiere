import { Suspense } from "react";
import { Canvas } from "@react-three/fiber";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import HeroScene from "../three/HeroScene";

const line = {
  hidden: { opacity: 0, y: 40 },
  show: (i) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 1.2, delay: 0.4 + i * 0.18, ease: [0.16, 1, 0.3, 1] },
  }),
};

export default function Hero() {
  return (
    <section className="hero" id="top">
      <div className="hero__canvas">
        <Canvas
          dpr={[1, 2]}
          camera={{ position: [0, 0, 5], fov: 35 }}
          gl={{ antialias: true, alpha: false }}
        >
          <Suspense fallback={null}>
            <HeroScene />
          </Suspense>
        </Canvas>
      </div>

      <div className="hero__grain" />

      <div className="hero__content shell">
        <motion.p
          className="eyebrow hero__eyebrow"
          variants={line}
          custom={0}
          initial="hidden"
          animate="show"
        >
          Couture Wedding Invitations
        </motion.p>

        <h1 className="hero__title">
          <motion.span variants={line} custom={1} initial="hidden" animate="show">
            The most exquisite
          </motion.span>
          <motion.span variants={line} custom={2} initial="hidden" animate="show">
            way to say <span className="serif-script">we&rsquo;re</span>
          </motion.span>
          <motion.span variants={line} custom={3} initial="hidden" animate="show">
            getting married.
          </motion.span>
        </h1>

        <motion.p
          className="hero__sub"
          variants={line}
          custom={4}
          initial="hidden"
          animate="show"
        >
          Lumière composes living, three-dimensional invitations — gold-leaf
          envelopes that open at a touch, sealed for the ones you love most.
        </motion.p>

        <motion.div
          className="hero__actions"
          variants={line}
          custom={5}
          initial="hidden"
          animate="show"
        >
          <Link to="/build" className="btn btn--gold">
            Compose Yours
          </Link>
          <a href="#invitation" className="btn btn--text">
            See it open →
          </a>
        </motion.div>
      </div>

      <motion.div
        className="hero__scroll"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.8, duration: 1.4 }}
      >
        <span>Scroll to unseal</span>
        <span className="hero__scroll-line" />
      </motion.div>
    </section>
  );
}
