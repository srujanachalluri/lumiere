import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { Environment, Lightformer, Text } from "@react-three/drei";
import * as THREE from "three";

const FONT = "/fonts/Cormorant.ttf";

const IVORY = "#f4ece0";
const GOLD = "#c9a063";

const clamp01 = (x) => Math.min(1, Math.max(0, x));
const smooth = (p, a, b) => {
  const t = clamp01((p - a) / (b - a));
  return t * t * (3 - 2 * t);
};
const lerp = THREE.MathUtils.lerp;

/* triangular top flap geometry, hinged along its top edge (y = 0) */
function useFlapGeometry() {
  return useMemo(() => {
    const shape = new THREE.Shape();
    shape.moveTo(-1.5, 0);
    shape.lineTo(1.5, 0);
    shape.lineTo(0, -1.02);
    shape.closePath();
    return new THREE.ShapeGeometry(shape);
  }, []);
}

export default function EnvelopeScene({
  progress,
  cardColor = IVORY,
  accent = GOLD,
  paper = "#e9ddc9",
  sealColor = "#8a1f2b",
  background = "#0a0908",
  names = "",
  monogram = "",
  dateLine = "",
  textColor = "#2a2018",
}) {
  const root = useRef();
  const flap = useRef();
  const card = useRef();
  const seal = useRef();
  const flapGeo = useFlapGeometry();

  useFrame(() => {
    const p = progress ? progress.get() : 0;

    // gentle settle of the whole envelope toward the viewer
    if (root.current) {
      root.current.rotation.x = lerp(0.26, 0.04, smooth(p, 0, 0.7));
      root.current.position.y = lerp(-0.15, 0.05, smooth(p, 0, 1));
    }
    // flap swings open and back
    if (flap.current) {
      flap.current.rotation.x = lerp(0, 2.45, smooth(p, 0.05, 0.55));
    }
    // card rises out and tilts up to face us
    if (card.current) {
      card.current.position.y = lerp(-0.05, 1.12, smooth(p, 0.32, 1));
      card.current.position.z = lerp(0.0, 0.5, smooth(p, 0.32, 1));
      card.current.rotation.x = lerp(0, -0.16, smooth(p, 0.5, 1));
    }
    // wax seal breaks away early
    if (seal.current) {
      const s = 1 - smooth(p, 0.02, 0.22);
      seal.current.scale.setScalar(0.0001 + s * 0.42);
      seal.current.material.opacity = s;
    }
  });

  return (
    <>
      <color attach="background" args={[background]} />
      <ambientLight intensity={0.5} />
      <directionalLight position={[3, 5, 4]} intensity={2.2} color="#ffeacb" />
      <directionalLight position={[-3, 1, 2]} intensity={0.8} color="#c9a063" />

      <group ref={root} rotation={[0.26, 0, 0]} scale={0.88}>
        {/* back panel */}
        <mesh position={[0, 0, -0.01]}>
          <planeGeometry args={[3, 2]} />
          <meshStandardMaterial color={paper} roughness={0.9} side={THREE.DoubleSide} />
        </mesh>

        {/* the card, hidden behind the front pocket until it rises */}
        <group ref={card} position={[0, -0.05, 0]}>
          <mesh position={[0, 0, 0.005]}>
            <planeGeometry args={[2.7, 1.78]} />
            <meshStandardMaterial color={cardColor} roughness={0.7} />
          </mesh>
          {/* accent inset border */}
          <lineSegments position={[0, 0, 0.02]}>
            <edgesGeometry args={[new THREE.PlaneGeometry(2.42, 1.5)]} />
            <lineBasicMaterial color={accent} />
          </lineSegments>

          {/* printed names, monogram & date */}
          {names && (
            <group position={[0, 0, 0.03]}>
              {monogram && (
                <Text
                  font={FONT}
                  fontSize={0.2}
                  color={accent}
                  anchorX="center"
                  anchorY="middle"
                  position={[0, 0.5, 0]}
                  letterSpacing={0.12}
                >
                  {monogram}
                </Text>
              )}
              <Text
                font={FONT}
                fontSize={0.34}
                color={textColor}
                anchorX="center"
                anchorY="middle"
                maxWidth={2.3}
                textAlign="center"
                lineHeight={1.05}
                position={[0, 0.07, 0]}
              >
                {names}
              </Text>
              <mesh position={[0, -0.33, 0]}>
                <planeGeometry args={[0.6, 0.008]} />
                <meshBasicMaterial color={accent} />
              </mesh>
              {dateLine && (
                <Text
                  font={FONT}
                  fontSize={0.11}
                  color={accent}
                  anchorX="center"
                  anchorY="middle"
                  letterSpacing={0.14}
                  maxWidth={2.2}
                  textAlign="center"
                  lineHeight={1.25}
                  position={[0, -0.52, 0]}
                >
                  {dateLine}
                </Text>
              )}
            </group>
          )}
        </group>

        {/* front pocket — covers the lower half */}
        <mesh position={[0, -0.5, 0.06]}>
          <planeGeometry args={[3, 1]} />
          <meshStandardMaterial color={paper} roughness={0.85} side={THREE.DoubleSide} />
        </mesh>
        {/* angled pocket seam — two gold lines meeting at the centre */}
        <line position={[0, 0, 0.071]}>
          <bufferGeometry>
            <bufferAttribute
              attach="attributes-position"
              count={3}
              itemSize={3}
              array={new Float32Array([-1.5, 0, 0, 0, -1, 0, 1.5, 0, 0])}
            />
          </bufferGeometry>
          <lineBasicMaterial color={accent} transparent opacity={0.45} />
        </line>

        {/* top flap, hinged at the top edge */}
        <group position={[0, 1, 0.05]}>
          <mesh ref={flap} geometry={flapGeo}>
            <meshStandardMaterial
              color={paper}
              roughness={0.82}
              side={THREE.DoubleSide}
            />
          </mesh>
        </group>

        {/* wax seal at the flap point */}
        <mesh ref={seal} position={[0, 0.02, 0.09]}>
          <cylinderGeometry args={[0.5, 0.5, 0.06, 40]} />
          <meshStandardMaterial
            color={sealColor}
            roughness={0.45}
            metalness={0.2}
            transparent
          />
        </mesh>
      </group>

      <Environment resolution={128}>
        <Lightformer intensity={2} position={[0, 2, 3]} scale={[5, 3, 1]} color="#fff2dc" />
        <Lightformer intensity={1.4} position={[-3, 0, 2]} scale={[3, 3, 1]} color="#e3c79a" />
      </Environment>
    </>
  );
}
