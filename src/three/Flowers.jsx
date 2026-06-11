import { useMemo, useRef, useLayoutEffect } from "react";
import { useFrame } from "@react-three/fiber";
import { mergeGeometries } from "three/addons/utils/BufferGeometryUtils.js";
import * as THREE from "three";

const PETALS = ["#f2d9d6", "#f4ece0", "#e8b7b0", "#e9cf9c", "#f7e7e2", "#d9a7a0"];

/* a small 5-petal blossom merged into one geometry so the whole field
   can render as a single instanced draw call */
function makeFlowerGeometry() {
  const parts = [];
  const petal = new THREE.SphereGeometry(0.5, 10, 8);
  petal.scale(0.16, 0.42, 0.07);
  petal.translate(0, 0.4, 0);
  for (let i = 0; i < 5; i++) {
    const p = petal.clone();
    p.rotateZ((i / 5) * Math.PI * 2);
    parts.push(p);
  }
  const center = new THREE.SphereGeometry(0.17, 10, 8);
  center.scale(1, 1, 0.6);
  parts.push(center);
  const merged = mergeGeometries(parts);
  petal.dispose();
  return merged;
}

export default function Flowers({ count = 16 }) {
  const ref = useRef();
  const geo = useMemo(makeFlowerGeometry, []);
  const dummy = useMemo(() => new THREE.Object3D(), []);

  // per-blossom drift + tumble parameters
  const seeds = useMemo(
    () =>
      Array.from({ length: count }, () => ({
        x: THREE.MathUtils.randFloat(-5, 5),
        y: THREE.MathUtils.randFloat(-2.4, 2.4),
        z: THREE.MathUtils.randFloat(-2.5, 1.2),
        speed: THREE.MathUtils.randFloat(0.35, 0.9),
        sway: THREE.MathUtils.randFloat(0.4, 1.2),
        phase: Math.random() * Math.PI * 2,
        scale: THREE.MathUtils.randFloat(0.28, 0.62),
        rx: THREE.MathUtils.randFloat(-0.6, 0.6),
        ry: THREE.MathUtils.randFloat(0.4, 1.4),
        rz: THREE.MathUtils.randFloat(-0.8, 0.8),
      })),
    [count]
  );

  useLayoutEffect(() => {
    const c = new THREE.Color();
    seeds.forEach((_, i) => {
      c.set(PETALS[i % PETALS.length]);
      ref.current.setColorAt(i, c);
    });
    if (ref.current.instanceColor) ref.current.instanceColor.needsUpdate = true;
  }, [seeds]);

  useFrame((state, dt) => {
    const t = state.clock.elapsedTime;
    seeds.forEach((s, i) => {
      // wind carries blossoms left → right and gently upward, then wraps
      s.x += dt * s.speed;
      if (s.x > 6) {
        s.x = -6;
        s.y = THREE.MathUtils.randFloat(-2.4, 2.4);
        s.z = THREE.MathUtils.randFloat(-2.5, 1.2);
      }
      const sy = s.y + Math.sin(t * s.sway + s.phase) * 0.35;
      dummy.position.set(s.x, sy, s.z);
      dummy.rotation.set(t * s.rx + s.phase, t * s.ry, t * s.rz);
      dummy.scale.setScalar(s.scale);
      dummy.updateMatrix();
      ref.current.setMatrixAt(i, dummy.matrix);
    });
    ref.current.instanceMatrix.needsUpdate = true;
  });

  return (
    <instancedMesh ref={ref} args={[geo, null, count]} frustumCulled={false}>
      <meshStandardMaterial
        roughness={0.55}
        metalness={0.05}
        side={THREE.DoubleSide}
        flatShading
      />
    </instancedMesh>
  );
}
