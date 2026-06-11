import { Suspense, useRef } from "react";
import { Canvas } from "@react-three/fiber";
import { motion, useScroll, useTransform } from "framer-motion";
import EnvelopeScene from "../three/EnvelopeScene";

export default function Invitation() {
  const sectionRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end end"],
  });

  // intro caption fades as the envelope begins to open
  const introOpacity = useTransform(scrollYProgress, [0, 0.18, 0.32], [1, 1, 0]);
  const introY = useTransform(scrollYProgress, [0, 0.32], [0, -40]);

  // the names reveal as the card lifts out
  const namesOpacity = useTransform(scrollYProgress, [0.45, 0.7], [0, 1]);
  const namesY = useTransform(scrollYProgress, [0.45, 0.85], [40, 0]);

  return (
    <section className="invitation" id="invitation" ref={sectionRef}>
      <div className="invitation__sticky">
        <div className="invitation__canvas">
          <Canvas
            dpr={[1, 2]}
            camera={{ position: [0, 0, 6.2], fov: 32 }}
            gl={{ antialias: true }}
          >
            <Suspense fallback={null}>
              <EnvelopeScene
                progress={scrollYProgress}
                monogram="A ✦ T"
                names="Aria & Theodore"
                dateLine="12 · 09 · 2026"
              />
            </Suspense>
          </Canvas>
        </div>

        <motion.div
          className="invitation__intro shell"
          style={{ opacity: introOpacity, y: introY }}
        >
          <p className="eyebrow">Chapter I — The Reveal</p>
          <h2>
            Sealed in wax.
            <br />
            <span className="serif-script">Opened</span> in wonder.
          </h2>
          <p className="invitation__hint">↓ keep scrolling</p>
        </motion.div>

        <motion.div
          className="invitation__names"
          style={{ opacity: namesOpacity, y: namesY }}
        >
          <p className="eyebrow">Together with their families</p>
          <h3 className="invitation__couple">
            at Villa <span className="serif-script">Sola</span> Cabiati
          </h3>
          <p className="invitation__date">Lake Como, Italy · half past four in the afternoon</p>
        </motion.div>
      </div>
    </section>
  );
}
