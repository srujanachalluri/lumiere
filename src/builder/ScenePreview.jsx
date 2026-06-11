import { Suspense, useEffect } from "react";
import { Canvas } from "@react-three/fiber";
import { useMotionValue, animate } from "framer-motion";
import HeroScene from "../three/HeroScene";
import EnvelopeScene from "../three/EnvelopeScene";
import VenueScene from "../three/VenueScene";
import { getTheme } from "./config";

const CAMERAS = {
  envelope: { position: [0, 0, 6.2], fov: 32 },
  rings: { position: [0, 0, 5], fov: 35 },
  arch: { position: [0, 0, 6], fov: 42 },
};

/* Renders the couple's selected signature scene, themed, looping on
   its own so there's motion without scrolling. */
export default function ScenePreview({ data }) {
  const theme = getTheme(data.theme);
  const scene = data.scene;
  const progress = useMotionValue(0);

  useEffect(() => {
    let controls;
    if (scene === "envelope") {
      progress.set(0);
      controls = animate(progress, [0, 1, 1, 0], {
        duration: 8,
        times: [0, 0.4, 0.8, 1],
        ease: "easeInOut",
        repeat: Infinity,
        repeatDelay: 0.5,
      });
    } else if (scene === "arch") {
      progress.set(0);
      controls = animate(progress, 1, {
        duration: 7,
        ease: "easeInOut",
        repeat: Infinity,
        repeatType: "reverse",
      });
    }
    return () => controls && controls.stop();
  }, [scene, progress]);

  return (
    <Canvas
      key={scene + theme.id}
      dpr={[1, 2]}
      camera={CAMERAS[scene] || CAMERAS.envelope}
      gl={{ antialias: true }}
    >
      <Suspense fallback={null}>
        {scene === "envelope" && (
          <EnvelopeScene
            progress={progress}
            background={theme.sceneBg}
            cardColor={theme.card.bg}
            accent={theme.card.accent}
            paper={theme.card.paper}
            sealColor={theme.card.seal}
            textColor={theme.card.text}
            names={`${data.partnerA || "Partner"} & ${data.partnerB || "Partner"}`}
            monogram={`${(data.partnerA?.[0] || "").toUpperCase()} ✦ ${(
              data.partnerB?.[0] || ""
            ).toUpperCase()}`}
            dateLine={data.dateText}
          />
        )}
        {scene === "rings" && <HeroScene background={theme.sceneBg} />}
        {scene === "arch" && (
          <VenueScene progress={progress} background={theme.sceneBg} />
        )}
      </Suspense>
    </Canvas>
  );
}
