"use client";

import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

/**
 * Waterline - Dynamic 3D water at top of tank with shimmer and bubbles
 * Region: top-center
 */
export function Waterline() {
  const meshRef = useRef<THREE.Mesh>(null);
  const particlesRef = useRef<THREE.Points>(null);

  useFrame((state) => {
    if (meshRef.current) {
      // Subtle wave motion
      meshRef.current.position.y = Math.sin(state.clock.elapsedTime * 0.5) * 0.02;
    }
    if (particlesRef.current) {
      particlesRef.current.rotation.y = state.clock.elapsedTime * 0.2;
    }
  });

  const bubbleCount = 20;
  const bubblePositions = new Float32Array(bubbleCount * 3);
  for (let i = 0; i < bubbleCount; i++) {
    bubblePositions[i * 3] = (Math.random() - 0.5) * 2;
    bubblePositions[i * 3 + 1] = Math.random() * 0.5;
    bubblePositions[i * 3 + 2] = (Math.random() - 0.5) * 2;
  }

  return (
    <group position={[0, 1.5, 0]}>
      {/* Water surface plane with shimmer */}
      <mesh ref={meshRef} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <planeGeometry args={[4, 2.5]} />
        <meshPhysicalMaterial
          color="#4da6ff"
          transparent
          opacity={0.6}
          roughness={0.1}
          metalness={0.2}
          ior={1.33}
        />
      </mesh>
      {/* Bubbles */}
      <points ref={particlesRef}>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            count={bubbleCount}
            array={bubblePositions}
            itemSize={3}
          />
        </bufferGeometry>
        <pointsMaterial
          size={0.03}
          color="#ffffff"
          transparent
          opacity={0.8}
          sizeAttenuation
        />
      </points>
    </group>
  );
}
