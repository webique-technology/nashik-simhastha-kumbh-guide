"use client";

import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

/**
 * A gold kalash (sacred pot) built from primitives, no model file needed.
 * Lathe profile = pot body, torus = rim/band, scaled spheres = mango leaves,
 * sphere = coconut.
 */
export default function Kalash({ spin = 0.35, scale = 1, ...props }) {
  const group = useRef();

  const profile = useMemo(
    () =>
      [
        [0.0, 0.0],
        [0.5, 0.0],
        [0.68, 0.08],
        [0.94, 0.42],
        [1.04, 0.82],
        [0.94, 1.18],
        [0.7, 1.42],
        [0.46, 1.58],
        [0.42, 1.78],
        [0.54, 1.9],
        [0.62, 2.0],
      ].map(([x, y]) => new THREE.Vector2(x, y)),
    [],
  );

  const leaves = useMemo(
    () => Array.from({ length: 9 }, (_, i) => (i / 9) * Math.PI * 2),
    [],
  );

  useFrame((_, delta) => {
    if (group.current) group.current.rotation.y += delta * spin;
  });

  return (
    <group ref={group} scale={scale} {...props}>
      <mesh>
        <latheGeometry args={[profile, 72]} />
        <meshStandardMaterial
          color="#E8A33A"
          metalness={0.55}
          roughness={0.32}
          emissive="#5C3300"
          emissiveIntensity={0.35}
          side={THREE.DoubleSide}
        />
      </mesh>

      {/* decorative bands */}
      <mesh position={[0, 0.82, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[1.045, 0.045, 16, 96]} />
        <meshStandardMaterial color="#B3261E" roughness={0.5} />
      </mesh>
      <mesh position={[0, 1.42, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[0.7, 0.04, 16, 96]} />
        <meshStandardMaterial color="#F7D58B" metalness={0.6} roughness={0.3} />
      </mesh>
      <mesh position={[0, 2.0, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[0.6, 0.06, 16, 96]} />
        <meshStandardMaterial color="#F7D58B" metalness={0.6} roughness={0.3} />
      </mesh>

      {/* mango leaves */}
      {leaves.map((angle, i) => (
        <group key={i} rotation={[0, angle, 0]} position={[0, 2.0, 0]}>
          <mesh
            position={[0.42, 0.28, 0]}
            rotation={[0, 0, -0.75]}
            scale={[0.16, 0.62, 0.035]}
          >
            <sphereGeometry args={[1, 18, 18]} />
            <meshStandardMaterial
              color={i % 2 ? "#2F7D4F" : "#3E9462"}
              roughness={0.6}
            />
          </mesh>
        </group>
      ))}

      {/* coconut */}
      <mesh position={[0, 2.38, 0]}>
        <sphereGeometry args={[0.46, 32, 32]} />
        <meshStandardMaterial color="#8A5A2B" roughness={0.8} />
      </mesh>
      <mesh position={[0, 2.86, 0]} scale={[0.08, 0.1, 0.08]}>
        <sphereGeometry args={[1, 12, 12]} />
        <meshStandardMaterial color="#5C3A1A" roughness={0.9} />
      </mesh>
    </group>
  );
}
