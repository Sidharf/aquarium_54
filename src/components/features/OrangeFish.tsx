"use client";

import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

/**
 * OrangeFish - 3D clownfish (orange/white stripes) swimming near bottom-right
 * Region: bottom-right, near plant
 */
export function OrangeFish() {
  const groupRef = useRef<THREE.Group>(null);

  useFrame((state) => {
    if (groupRef.current) {
      const t = state.clock.elapsedTime * 0.5;
      // Swim in random-ish pattern, staying near bottom-right
      groupRef.current.position.x = 0.8 + Math.sin(t * 0.7) * 0.4;
      groupRef.current.position.y = -0.6 + Math.sin(t * 0.5) * 0.15;
      groupRef.current.position.z = 0.3 + Math.cos(t * 0.6) * 0.3;
      groupRef.current.rotation.y = Math.atan2(
        Math.cos(t * 0.6),
        Math.sin(t * 0.7)
      );
      // Tail sway
      if (groupRef.current.children[1]) {
        (groupRef.current.children[1] as THREE.Mesh).rotation.z =
          Math.sin(t * 2) * 0.3;
      }
    }
  });

  return (
    <group ref={groupRef}>
      {/* Body - orange with white stripe */}
      <mesh castShadow>
        <sphereGeometry args={[0.08, 16, 16]} />
        <meshStandardMaterial
          color="#ff8c42"
          roughness={0.4}
          metalness={0.1}
        />
      </mesh>
      {/* White stripe */}
      <mesh position={[0, 0.02, 0]} castShadow>
        <sphereGeometry args={[0.07, 16, 16, 0, Math.PI * 2, 0, Math.PI * 0.4]} />
        <meshStandardMaterial color="#ffffff" roughness={0.5} />
      </mesh>
      {/* Tail - orange */}
      <mesh position={[-0.12, 0, 0]} castShadow>
        <sphereGeometry args={[0.04, 8, 8]} />
        <meshStandardMaterial color="#ff8c42" roughness={0.4} />
      </mesh>
      {/* Dorsal fin */}
      <mesh position={[0, 0.1, 0]} rotation={[0.3, 0, 0]} castShadow>
        <boxGeometry args={[0.02, 0.1, 0.08]} />
        <meshStandardMaterial color="#ff8c42" roughness={0.4} />
      </mesh>
    </group>
  );
}
