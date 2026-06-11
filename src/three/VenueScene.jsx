import { useMemo, useRef, useLayoutEffect } from "react";
import { useFrame } from "@react-three/fiber";
import { Environment, Lightformer, Sparkles } from "@react-three/drei";
import * as THREE from "three";

const clamp01 = (x) => Math.min(1, Math.max(0, x));
const smooth = (p, a, b) => {
  const t = clamp01((p - a) / (b - a));
  return t * t * (3 - 2 * t);
};
const lerp = THREE.MathUtils.lerp;

const BLOOMS = ["#e8b7b0", "#f0d6a3", "#d98c8c", "#caa57a", "#9caa7a"];

/* clustered blossoms placed along the arch + legs */
function Florals() {
  const ref = useRef();
  const count = 150;

  const data = useMemo(() => {
    const arr = [];
    const color = new THREE.Color();
    const tmp = new THREE.Object3D();
    for (let i = 0; i < count; i++) {
      const onArch = i < count * 0.6;
      let x, y;
      if (onArch) {
        const a = Math.PI * (i / (count * 0.6)); // 0..PI across the arch
        x = Math.cos(a) * 2.25 + (Math.random() - 0.5) * 0.35;
        y = Math.sin(a) * 2.25 + (Math.random() - 0.5) * 0.35;
      } else {
        const leg = Math.random() > 0.5 ? 1 : -1;
        x = leg * 2.25 + (Math.random() - 0.5) * 0.4;
        y = -Math.random() * 3.0;
      }
      const z = (Math.random() - 0.5) * 0.5;
      const s = 0.12 + Math.random() * 0.16;
      tmp.position.set(x, y, z);
      tmp.rotation.set(Math.random() * 6, Math.random() * 6, Math.random() * 6);
      tmp.scale.setScalar(s);
      tmp.updateMatrix();
      color.set(BLOOMS[(Math.random() * BLOOMS.length) | 0]);
      arr.push({ matrix: tmp.matrix.clone(), color: color.clone() });
    }
    return arr;
  }, []);

  useLayoutEffect(() => {
    data.forEach((d, i) => {
      ref.current.setMatrixAt(i, d.matrix);
      ref.current.setColorAt(i, d.color);
    });
    ref.current.instanceMatrix.needsUpdate = true;
    if (ref.current.instanceColor) ref.current.instanceColor.needsUpdate = true;
  }, [data]);

  return (
    <instancedMesh ref={ref} args={[null, null, count]} castShadow>
      <icosahedronGeometry args={[1, 0]} />
      <meshStandardMaterial roughness={0.6} metalness={0.05} flatShading />
    </instancedMesh>
  );
}

/* drifting petals using a soft round sprite generated on a canvas */
function Petals() {
  const ref = useRef();
  const count = 320;

  const texture = useMemo(() => {
    const c = document.createElement("canvas");
    c.width = c.height = 64;
    const ctx = c.getContext("2d");
    const g = ctx.createRadialGradient(32, 32, 0, 32, 32, 32);
    g.addColorStop(0, "rgba(255,232,224,1)");
    g.addColorStop(0.4, "rgba(232,183,176,0.85)");
    g.addColorStop(1, "rgba(232,183,176,0)");
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, 64, 64);
    const tex = new THREE.CanvasTexture(c);
    return tex;
  }, []);

  const positions = useMemo(() => {
    const arr = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      arr[i * 3] = (Math.random() - 0.5) * 12;
      arr[i * 3 + 1] = Math.random() * 9 - 3;
      arr[i * 3 + 2] = (Math.random() - 0.5) * 8;
    }
    return arr;
  }, []);

  useFrame((state, dt) => {
    const pos = ref.current.geometry.attributes.position;
    const t = state.clock.elapsedTime;
    for (let i = 0; i < count; i++) {
      let y = pos.array[i * 3 + 1] - dt * (0.25 + (i % 5) * 0.05);
      if (y < -4) y = 6;
      pos.array[i * 3 + 1] = y;
      pos.array[i * 3] += Math.sin(t * 0.4 + i) * dt * 0.12;
    }
    pos.needsUpdate = true;
    ref.current.rotation.y += dt * 0.01;
  });

  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={count}
          array={positions}
          itemSize={3}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.28}
        map={texture}
        transparent
        depthWrite={false}
        opacity={0.9}
        blending={THREE.AdditiveBlending}
        sizeAttenuation
      />
    </points>
  );
}

export default function VenueScene({ progress, background = "#0c0a09" }) {
  const world = useRef();

  useFrame(() => {
    const p = progress ? progress.get() : 0;
    if (world.current) {
      // fly the scene toward and past the viewer
      world.current.position.z = lerp(-4.5, 2.2, smooth(p, 0, 1));
      world.current.position.y = lerp(-1.2, -0.2, smooth(p, 0, 1));
      world.current.rotation.y = lerp(-0.25, 0.12, smooth(p, 0, 1));
    }
  });

  return (
    <>
      <color attach="background" args={[background]} />
      <fog attach="fog" args={[background, 4, 12]} />
      <ambientLight intensity={0.55} />
      <directionalLight position={[4, 6, 5]} intensity={2.4} color="#ffe7c8" />
      <pointLight position={[-3, 2, 3]} intensity={20} color="#e8b7b0" />

      <group ref={world}>
        {/* the arch — a half torus standing upright */}
        <mesh position={[0, 0, 0]} castShadow>
          <torusGeometry args={[2.25, 0.12, 24, 80, Math.PI]} />
          <meshStandardMaterial color="#caa57a" roughness={0.7} metalness={0.15} />
        </mesh>
        {/* legs */}
        {[-1, 1].map((side) => (
          <mesh key={side} position={[side * 2.25, -1.5, 0]} castShadow>
            <cylinderGeometry args={[0.12, 0.14, 3, 20]} />
            <meshStandardMaterial color="#caa57a" roughness={0.7} metalness={0.15} />
          </mesh>
        ))}

        <Florals />
      </group>

      <Petals />
      <Sparkles count={50} scale={[12, 8, 8]} size={3} speed={0.2} color="#f0d6a3" opacity={0.5} />

      <Environment resolution={128}>
        <Lightformer intensity={1.6} position={[0, 3, 4]} scale={[6, 3, 1]} color="#fff2dc" />
        <Lightformer intensity={1.2} position={[0, -2, 2]} scale={[6, 2, 1]} color="#e8b7b0" />
      </Environment>
    </>
  );
}
