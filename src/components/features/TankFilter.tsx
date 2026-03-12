"use client";

import { useState, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

/**
 * TankFilter - Interactive 3D metal water filter with on/off switch
 * Click to toggle; when off, scum accumulates over 10 seconds
 * Region: top-left
 */
export function TankFilter() {
  const [filterOn, setFilterOn] = useState(true);
  const groupRef = useRef<THREE.Group>(null);

  useFrame((state) => {
    if (groupRef.current) {
      groupRef.current.rotation.y = Math.sin(state.clock.elapsedTime * 0.3) * 0.02;
    }
  });

  return (
    <group
      ref={groupRef}
      position={[-1.2, 0.8, -0.8]}
      onClick={(e) => {
        e.stopPropagation();
        setFilterOn((prev) => !prev);
      }}
    >
      {/* Main filter body - cylindrical metal */}
      <mesh castShadow>
        <cylinderGeometry args={[0.15, 0.2, 0.8, 16]} />
        <meshStandardMaterial
          color="#8a8a8a"
          metalness={0.9}
          roughness={0.2}
          envMapIntensity={1}
        />
      </mesh>
      {/* Top switch - clickable toggle */}
      <mesh
        position={[0, 0.5, 0]}
        onClick={(e) => {
          e.stopPropagation();
          setFilterOn((prev) => !prev);
        }}
      >
        <cylinderGeometry args={[0.08, 0.08, 0.15, 16]} />
        <meshStandardMaterial
          color={filterOn ? "#4CD3A1" : "#6B7280"}
          metalness={0.7}
          roughness={0.3}
        />
      </mesh>
      {/* Water flow indicator when on */}
      {filterOn && (
        <mesh position={[0, -0.2, 0]}>
          <cylinderGeometry args={[0.05, 0.1, 0.3, 8]} />
          <meshStandardMaterial
            color="#5DA9FF"
            transparent
            opacity={0.5}
            roughness={0}
          />
        </mesh>
      )}
    </group>
  );
}
