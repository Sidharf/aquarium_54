"use client";

import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

/**
 * Plant - 3D lush leafy plant from pebbles
 * Sways with water; click releases with elastic swing
 * Region: bottom-right
 */
export function Plant() {
  const groupRef = useRef<THREE.Group>(null);
  const swingRef = useRef(0);
  const velocityRef = useRef(0);

  useFrame((state) => {
    if (!groupRef.current) return;

    const t = state.clock.elapsedTime;
    const naturalSway = Math.sin(t * 1.2) * 0.1;
    velocityRef.current *= 0.92;
    swingRef.current = Math.max(-0.5, Math.min(0.5, swingRef.current + velocityRef.current));

    groupRef.current.rotation.z = naturalSway + swingRef.current;
    groupRef.current.rotation.x = Math.sin(t * 0.8) * 0.05;
  });

  return (
    <group
      ref={groupRef}
      position={[1, -0.85, -0.4]}
      onClick={(e) => {
        e.stopPropagation();
        velocityRef.current = -0.3; // Elastic swing on click
      }}
    >
      {/* Stem */}
      <mesh castShadow>
        <cylinderGeometry args={[0.02, 0.04, 0.5, 8]} />
        <meshStandardMaterial
          color="#2d5a27"
          roughness={0.7}
          metalness={0}
        />
      </mesh>
      {/* Leaves */}
      {[0.2, 0.35, 0.45].map((y, i) => (
        <mesh
          key={i}
          position={[0.08 * (i - 1), y, 0]}
          rotation={[0, 0, 0.3]}
          castShadow
        >
          <boxGeometry args={[0.15, 0.04, 0.08]} />
          <meshStandardMaterial
            color="#228b22"
            roughness={0.6}
            metalness={0}
          />
        </mesh>
      ))}
      {/* Top leaves cluster */}
      <mesh position={[0, 0.55, 0]} castShadow>
        <sphereGeometry args={[0.08, 8, 8]} />
        <meshStandardMaterial
          color="#006400"
          roughness={0.6}
          metalness={0}
        />
      </mesh>
    </group>
  );
}
