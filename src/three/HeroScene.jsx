import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import {
  Float,
  Environment,
  Lightformer,
  Sparkles,
  MeshTransmissionMaterial,
} from "@react-three/drei";
import * as THREE from "three";
import Flowers from "./Flowers";

const GOLD = "#c9a063";

function Ring({ rotation = [0, 0, 0], radius = 1.15, tube = 0.085 }) {
  return (
    <mesh rotation={rotation} castShadow>
      <torusGeometry args={[radius, tube, 48, 180]} />
      <meshStandardMaterial
        color={GOLD}
        metalness={0.85}
        roughness={0.22}
        emissive={"#3a2a12"}
        emissiveIntensity={0.5}
        envMapIntensity={2.4}
      />
    </mesh>
  );
}

function Diamond() {
  const ref = useRef();
  useFrame((_, dt) => {
    if (ref.current) ref.current.rotation.y += dt * 0.45;
  });
  return (
    <mesh ref={ref} scale={0.9}>
      <octahedronGeometry args={[1, 0]} />
      <MeshTransmissionMaterial
        thickness={0.9}
        roughness={0}
        ior={2.4}
        chromaticAberration={0.6}
        anisotropy={0.3}
        distortion={0.2}
        distortionScale={0.3}
        temporalDistortion={0.1}
        color="#fff7e8"
        attenuationColor="#f0d6a3"
        attenuationDistance={1.4}
      />
    </mesh>
  );
}

/* The whole jewel cluster, gently parallaxing toward the cursor */
function Jewels() {
  const group = useRef();
  useFrame((state) => {
    if (!group.current) return;
    const { x, y } = state.pointer;
    group.current.rotation.y = THREE.MathUtils.lerp(
      group.current.rotation.y,
      x * 0.4,
      0.05
    );
    group.current.rotation.x = THREE.MathUtils.lerp(
      group.current.rotation.x,
      -y * 0.3,
      0.05
    );
  });

  return (
    <group ref={group} position={[1.6, 0.25, 0]}>
      <Float speed={1.6} rotationIntensity={0.4} floatIntensity={0.8}>
        <group rotation={[0.3, 0, 0]}>
          <Ring rotation={[Math.PI / 2.1, 0.2, 0]} radius={1.25} />
          <Ring rotation={[Math.PI / 2.6, -0.55, 0.4]} radius={1.05} />
          <group position={[0.1, 0.05, 0.15]}>
            <Diamond />
          </group>
        </group>
      </Float>
      <Sparkles
        count={60}
        scale={[6, 4, 4]}
        size={2.4}
        speed={0.3}
        opacity={0.7}
        color="#f0d6a3"
      />
    </group>
  );
}

export default function HeroScene({ background = "#0a0908" }) {
  return (
    <>
      <color attach="background" args={[background]} />
      <ambientLight intensity={0.5} />
      <spotLight
        position={[5, 6, 4]}
        angle={0.5}
        penumbra={1}
        intensity={70}
        color="#ffe7c0"
      />
      <pointLight position={[2.5, 1, 4]} intensity={28} color="#ffd9a0" />
      <pointLight position={[-4, -2, -3]} intensity={14} color="#8c6b3a" />

      <Jewels />
      <Flowers count={24} />

      {/* studio environment built from light cards — no network fetch */}
      <Environment resolution={256}>
        <Lightformer
          intensity={3}
          position={[0, 3, 2]}
          scale={[6, 3, 1]}
          color="#fff2dc"
        />
        <Lightformer
          intensity={2}
          position={[-4, 1, 1]}
          scale={[3, 4, 1]}
          color="#e3c79a"
        />
        <Lightformer
          intensity={1.5}
          position={[4, -1, 2]}
          scale={[3, 3, 1]}
          color="#c9a063"
        />
        <Lightformer
          intensity={2.5}
          position={[0, -3, -2]}
          scale={[6, 2, 1]}
          color="#ffffff"
        />
      </Environment>
    </>
  );
}
