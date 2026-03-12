"use client";

import { useState, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

/**
 * BlueFish - Interactive 3D dark blue fish with yellow fins
 * Click: eyes widen, body wriggles for 3 seconds
 * Region: center
 */
export function BlueFish() {
  const [clicked, setClicked] = useState(false);
  const clickTime = useRef(0);
  const clockRef = useRef({ elapsedTime: 0 });
  const groupRef = useRef<THREE.Group>(null);

  useFrame((state) => {
    clockRef.current = state.clock;
    if (!groupRef.current) return;

    const t = state.clock.elapsedTime;
    if (clicked && t - clickTime.current > 3) setClicked(false);
    const isWriggling = clicked && t - clickTime.current < 3;

    if (isWriggling) {
      // Rapid wriggle
      groupRef.current.rotation.z = Math.sin(t * 15) * 0.4;
      groupRef.current.position.x = Math.sin(t * 12) * 0.05;
      groupRef.current.position.y = Math.cos(t * 10) * 0.05;
    } else {
      // Normal slow swim
      groupRef.current.rotation.z = Math.sin(t * 0.5) * 0.1;
      groupRef.current.position.x = Math.sin(t * 0.4) * 0.5;
      groupRef.current.position.y = Math.cos(t * 0.3) * 0.3;
      groupRef.current.position.z = Math.sin(t * 0.35) * 0.2;
      groupRef.current.rotation.y = Math.atan2(
        Math.cos(t * 0.3),
        Math.sin(t * 0.4)
      );
    }
  });

  const handleClick = () => {
    setClicked(true);
    clickTime.current = clockRef.current.elapsedTime;
  };

  return (
    <group
      ref={groupRef}
      onClick={(e) => {
        e.stopPropagation();
        handleClick();
      }}
    >
      {/* Body - dark blue */}
      <mesh castShadow>
        <sphereGeometry args={[0.1, 20, 20]} />
        <meshStandardMaterial
          color="#1e3a5f"
          roughness={0.3}
          metalness={0.2}
        />
      </mesh>
      {/* Dorsal fin - yellow */}
      <mesh position={[0, 0.12, 0]} rotation={[0.2, 0, 0]} castShadow>
        <boxGeometry args={[0.02, 0.12, 0.1]} />
        <meshStandardMaterial color="#ffd54f" roughness={0.5} />
      </mesh>
      {/* Tail - yellow */}
      <mesh position={[-0.14, 0, 0]} castShadow>
        <sphereGeometry args={[0.05, 12, 12]} />
        <meshStandardMaterial color="#ffd54f" roughness={0.5} />
      </mesh>
      {/* Eyes - widen when clicked */}
      <mesh
        position={[0.06, 0.04, 0.09]}
        scale={clicked ? [1.5, 1.5, 1] : [1, 1, 1]}
      >
        <sphereGeometry args={[0.025, 12, 12]} />
        <meshStandardMaterial color="#ffffff" />
      </mesh>
      <mesh
        position={[0.06, 0.04, -0.09]}
        scale={clicked ? [1.5, 1.5, 1] : [1, 1, 1]}
      >
        <sphereGeometry args={[0.025, 12, 12]} />
        <meshStandardMaterial color="#ffffff" />
      </mesh>
    </group>
  );
}
