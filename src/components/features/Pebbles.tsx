"use client";

import { useRef } from "react";
import * as THREE from "three";
import { MOCK_PEBBLE_COUNT } from "@/data/mock";

/**
 * Pebbles - 3D tan rocks lining bottom of tank
 * Region: bottom-center
 */
export function Pebbles() {
  const groupRef = useRef<THREE.Group>(null);

  const pebbles = Array.from({ length: MOCK_PEBBLE_COUNT }, (_, i) => ({
    position: [
      (Math.random() - 0.5) * 1.8,
      -1,
      (Math.random() - 0.5) * 1.2,
    ] as [number, number, number],
    scale: 0.03 + Math.random() * 0.04,
    rotation: [
      Math.random() * 0.5,
      Math.random() * Math.PI * 2,
      Math.random() * 0.3,
    ] as [number, number, number],
  }));

  return (
    <group ref={groupRef} position={[0, 0, 0]}>
      {pebbles.map((p, i) => (
        <mesh
          key={i}
          position={p.position}
          rotation={p.rotation}
          castShadow
        >
          <dodecahedronGeometry args={[p.scale, 0]} />
          <meshStandardMaterial
            color="#d2b48c"
            roughness={0.9}
            metalness={0.05}
          />
        </mesh>
      ))}
    </group>
  );
}
