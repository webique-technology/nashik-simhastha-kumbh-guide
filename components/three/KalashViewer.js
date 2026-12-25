"use client";

import { useEffect, useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import Kalash from "./Kalash";

function Tilt({ children }) {
  const ref = useRef();
  const mouse = useRef({ x: 0, y: 0 });
  useEffect(() => {
    const onMove = (e) => {
      mouse.current.x = (e.clientX / window.innerWidth) * 2 - 1;
      mouse.current.y = (e.clientY / window.innerHeight) * 2 - 1;
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, []);
  useFrame((_, d) => {
    if (!ref.current) return;
    const e = 1 - Math.pow(0.001, d);
    ref.current.rotation.x +=
      (mouse.current.y * 0.18 - ref.current.rotation.x) * e;
  });
  return <group ref={ref}>{children}</group>;
}

/** Small interactive 3D kalash used in the "About" section. */
export default function KalashViewer() {
  const wrap = useRef();
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const io = new IntersectionObserver(
      ([entry]) => setVisible(entry.isIntersecting),
      { threshold: 0.1 },
    );
    if (wrap.current) io.observe(wrap.current);
    return () => io.disconnect();
  }, []);

  return (
    <div
      ref={wrap}
      className="kalash-viewer"
      role="img"
      aria-label="Rotating 3D golden kalash"
    >
      <Canvas
        camera={{ position: [0, 1.4, 7], fov: 36 }}
        dpr={[1, 1.5]}
        frameloop={visible ? "always" : "never"}
        gl={{ antialias: true, alpha: true }}
      >
        <ambientLight intensity={1} />
        <directionalLight
          position={[4, 6, 5]}
          intensity={2.4}
          color="#FFE2B0"
        />
        <pointLight position={[-4, 1, 3]} intensity={25} color="#FF9F43" />
        <Tilt>
          <Kalash position={[0, -1.4, 0]} scale={1.2} spin={0.5} />
        </Tilt>
      </Canvas>
    </div>
  );
}
