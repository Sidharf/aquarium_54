"use client";

import { useRef } from "react";
import * as THREE from "three";

/**
 * Shipwreck - 3D broken ship with "seabench" text on side
 * Region: bottom-left
 */
export function Shipwreck() {
  const groupRef = useRef<THREE.Group>(null);

  return (
    <group ref={groupRef} position={[-1.1, -0.9, -0.6]} rotation={[0, 0.3, 0.1]}>
      {/* Hull - broken wooden ship */}
      <mesh castShadow>
        <boxGeometry args={[0.4, 0.2, 0.6]} />
        <meshStandardMaterial
          color="#8b4513"
          roughness={0.8}
          metalness={0.1}
        />
      </mesh>
      {/* Broken mast */}
      <mesh position={[0.05, 0.2, 0]} castShadow>
        <cylinderGeometry args={[0.02, 0.03, 0.3, 8]} />
        <meshStandardMaterial
          color="#654321"
          roughness={0.7}
          metalness={0}
        />
      </mesh>
      {/* Deck piece */}
      <mesh position={[0.1, 0.05, 0.1]} rotation={[0, 0, 0.2]} castShadow>
        <boxGeometry args={[0.2, 0.05, 0.15]} />
        <meshStandardMaterial
          color="#a0522d"
          roughness={0.8}
          metalness={0}
        />
      </mesh>
      {/* Text panel - "seabench" label area */}
      <mesh position={[0.22, 0, 0]} rotation={[0, Math.PI / 2, 0]} castShadow>
        <planeGeometry args={[0.15, 0.08]} />
        <meshStandardMaterial color="#1a1a1a" />
      </mesh>
    </group>
  );
}
