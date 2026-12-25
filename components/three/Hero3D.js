"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";
import Kalash from "./Kalash";

/* ---------- floating diya (lamp) on the river ---------- */
function Diya({ position, phase }) {
  const ref = useRef();
  useFrame(({ clock }) => {
    if (!ref.current) return;
    const t = clock.elapsedTime;
    ref.current.position.y = position[1] + Math.sin(t * 1.2 + phase) * 0.06;
    ref.current.rotation.z = Math.sin(t * 0.8 + phase) * 0.05;
  });
  return (
    <group ref={ref} position={position}>
      <mesh>
        <cylinderGeometry args={[0.24, 0.13, 0.13, 24]} />
        <meshStandardMaterial color="#B5541C" roughness={0.6} />
      </mesh>
      <mesh position={[0, 0.17, 0]}>
        <sphereGeometry args={[0.065, 12, 12]} />
        <meshBasicMaterial color="#FFD166" />
      </mesh>
      <mesh position={[0, 0.17, 0]} scale={[1, 1.6, 1]}>
        <sphereGeometry args={[0.1, 12, 12]} />
        <meshBasicMaterial color="#FFB347" transparent opacity={0.35} />
      </mesh>
    </group>
  );
}

/* ---------- expanding ripple rings around the kalash ---------- */
function Ripples() {
  const rings = useRef([]);
  useFrame(({ clock }) => {
    rings.current.forEach((mesh, i) => {
      if (!mesh) return;
      const t = (clock.elapsedTime * 0.35 + i / 3) % 1;
      const s = 1 + t * 3.2;
      mesh.scale.set(s, s, 1);
      mesh.material.opacity = (1 - t) * 0.45;
    });
  });
  return (
    <group position={[0, -0.04, 0]} rotation={[-Math.PI / 2, 0, 0]}>
      {[0, 1, 2].map((i) => (
        <mesh key={i} ref={(el) => (rings.current[i] = el)}>
          <ringGeometry args={[1.0, 1.04, 96]} />
          <meshBasicMaterial
            color="#FFF3DE"
            transparent
            opacity={0.4}
            side={THREE.DoubleSide}
            depthWrite={false}
          />
        </mesh>
      ))}
    </group>
  );
}

/* ---------- armillary rings that slowly rotate ---------- */
function Halo() {
  const a = useRef();
  const b = useRef();
  const c = useRef();
  useFrame((_, d) => {
    if (a.current) a.current.rotation.z += d * 0.12;
    if (b.current) b.current.rotation.x += d * 0.18;
    if (c.current) c.current.rotation.y += d * 0.22;
  });
  return (
    <group position={[0, 1.4, 0]}>
      <mesh ref={a}>
        <torusGeometry args={[2.9, 0.012, 8, 160]} />
        <meshBasicMaterial color="#E8731A" transparent opacity={0.7} />
      </mesh>
      <mesh ref={b} rotation={[1.1, 0.3, 0]}>
        <torusGeometry args={[2.4, 0.01, 8, 160]} />
        <meshBasicMaterial color="#B84A08" transparent opacity={0.55} />
      </mesh>
      <mesh ref={c} rotation={[0.4, 0, 1.0]}>
        <torusGeometry args={[3.4, 0.008, 8, 160]} />
        <meshBasicMaterial color="#7A1F2B" transparent opacity={0.4} />
      </mesh>
    </group>
  );
}

/* ---------- rising embers ---------- */
function Embers({ count }) {
  const ref = useRef();
  const data = useMemo(() => {
    const pos = new Float32Array(count * 3);
    const speed = new Float32Array(count);
    for (let i = 0; i < count; i++) {
      pos[i * 3] = (Math.random() - 0.5) * 14;
      pos[i * 3 + 1] = Math.random() * 8 - 2;
      pos[i * 3 + 2] = (Math.random() - 0.5) * 6 - 1;
      speed[i] = 0.15 + Math.random() * 0.45;
    }
    return { pos, speed };
  }, [count]);

  useFrame((_, delta) => {
    const attr = ref.current?.geometry.attributes.position;
    if (!attr) return;
    for (let i = 0; i < count; i++) {
      let y = attr.array[i * 3 + 1] + data.speed[i] * delta;
      if (y > 6) y = -2;
      attr.array[i * 3 + 1] = y;
    }
    attr.needsUpdate = true;
  });

  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={count}
          array={data.pos}
          itemSize={3}
        />
      </bufferGeometry>
      <pointsMaterial
        color="#F29A38"
        size={0.07}
        transparent
        opacity={0.9}
        sizeAttenuation
        depthWrite={false}
      />
    </points>
  );
}

/* ---------- parallax rig: mouse + scroll ---------- */
function Rig({ children }) {
  const outer = useRef();
  const mouse = useRef({ x: 0, y: 0 });
  const viewport = useThree((s) => s.viewport);

  useEffect(() => {
    const onMove = (e) => {
      mouse.current.x = (e.clientX / window.innerWidth) * 2 - 1;
      mouse.current.y = (e.clientY / window.innerHeight) * 2 - 1;
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, []);

  useFrame((_, delta) => {
    const g = outer.current;
    if (!g) return;
    const wide = viewport.width > 9;
    const targetX = wide ? viewport.width * 0.2 : 0;
    const scrollY = typeof window !== "undefined" ? window.scrollY : 0;
    const ease = 1 - Math.pow(0.001, delta);
    g.position.x += (targetX - g.position.x) * ease;
    g.position.y += (-1.1 - scrollY * 0.0025 - g.position.y) * ease;
    g.rotation.x += (mouse.current.y * 0.12 - g.rotation.x) * ease;
    g.rotation.z += (-mouse.current.x * 0.05 - g.rotation.z) * ease;
    const s = Math.max(0.6, 1 - scrollY * 0.0004);
    g.scale.setScalar(s);
  });

  return <group ref={outer}>{children}</group>;
}

export default function Hero3D() {
  const wrap = useRef();
  const [visible, setVisible] = useState(true);
  const [supported, setSupported] = useState(true);
  const [small, setSmall] = useState(false);

  useEffect(() => {
    try {
      const c = document.createElement("canvas");
      setSupported(!!(c.getContext("webgl2") || c.getContext("webgl")));
    } catch {
      setSupported(false);
    }
    setSmall(window.innerWidth < 768);
    const io = new IntersectionObserver(
      ([entry]) => setVisible(entry.isIntersecting),
      { threshold: 0 },
    );
    if (wrap.current) io.observe(wrap.current);
    return () => io.disconnect();
  }, []);

  const reduced =
    typeof window !== "undefined" &&
    window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;

  if (!supported) return null;

  return (
    <div ref={wrap} className="hero3d" aria-hidden="true">
      <Canvas
        camera={{ position: [0, 0.6, 8.5], fov: 38 }}
        dpr={[1, small ? 1.25 : 1.75]}
        frameloop={visible && !reduced ? "always" : "demand"}
        gl={{
          antialias: true,
          alpha: true,
          powerPreference: "high-performance",
        }}
      >
        <ambientLight intensity={0.95} />
        <directionalLight
          position={[4, 6, 5]}
          intensity={2.4}
          color="#FFE2B0"
        />
        <pointLight position={[-4, 1, 3]} intensity={25} color="#FF9F43" />
        <pointLight position={[2, 3, -2]} intensity={15} color="#FFD08F" />

        <Rig>
          <Kalash scale={1.15} />
          <Halo />
          <Ripples />
          <Diya position={[-2.2, 0.05, 1.2]} phase={0.2} />
          <Diya position={[2.4, 0.05, 1.0]} phase={1.4} />
          <Diya position={[-1.2, 0.05, 2.2]} phase={2.4} />
          <Diya position={[1.5, 0.05, 2.5]} phase={3.1} />
          <Diya position={[3.6, 0.05, -0.3]} phase={4.4} />
          <Diya position={[-3.5, 0.05, -0.2]} phase={5.2} />
        </Rig>
        <Embers count={small ? 60 : 140} />
      </Canvas>
    </div>
  );
}
