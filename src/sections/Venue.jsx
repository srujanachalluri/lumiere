import { Suspense, useRef } from "react";
import { Canvas } from "@react-three/fiber";
import { motion, useScroll, useTransform } from "framer-motion";
import VenueScene from "../three/VenueScene";

export default function Venue() {
  const sectionRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end end"],
  });

  const introOpacity = useTransform(scrollYProgress, [0, 0.2, 0.34], [1, 1, 0]);
  const outroOpacity = useTransform(scrollYProgress, [0.62, 0.82], [0, 1]);
  const outroY = useTransform(scrollYProgress, [0.62, 0.92], [40, 0]);

  return (
    <section className="venue" id="venue" ref={sectionRef}>
      <div className="venue__sticky">
        <div className="venue__canvas">
          <Canvas
            dpr={[1, 2]}
            camera={{ position: [0, 0, 6], fov: 42 }}
            gl={{ antialias: true }}
          >
            <Suspense fallback={null}>
              <VenueScene progress={scrollYProgress} />
            </Suspense>
          </Canvas>
        </div>

        <motion.div className="venue__intro shell" style={{ opacity: introOpacity }}>
          <p className="eyebrow">Chapter II — The Setting</p>
          <h2>
            Walk them through
            <br />
            <span className="serif-script">your</span> world.
          </h2>
        </motion.div>

        <motion.div
          className="venue__outro shell"
          style={{ opacity: outroOpacity, y: outroY }}
        >
          <h2>Every petal, placed by hand.</h2>
          <p>
            Each invitation carries an interactive scene of your venue — the arch,
            the light, the bloom of the season — so guests arrive having already
            fallen for the day.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
