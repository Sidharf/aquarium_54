"use client";

import { Canvas } from "@react-three/fiber";
import { OrbitControls } from "@react-three/drei";
import { Waterline } from "./features/Waterline";
import { TankFilter } from "./features/TankFilter";
import { OrangeFish } from "./features/OrangeFish";
import { Shipwreck } from "./features/Shipwreck";
import { BlueFish } from "./features/BlueFish";
import { Pebbles } from "./features/Pebbles";
import { Plant } from "./features/Plant";

/**
 * S1 - Interactive 3D Fish Tank
 * Feature layout per spec: waterline (top-center), tankfilter (top-left),
 * bluefish (center), shipwreck (bottom-left), orangefish (bottom-right),
 * plant (bottom-right), pebbles (bottom-center)
 */
export function AquariumScene() {
  return (
    <div className="w-full h-screen bg-[#4da6ff]">
      <Canvas
        camera={{ position: [0, 0, 3], fov: 50 }}
        shadows
        gl={{ antialias: true, alpha: false }}
      >
        <ambientLight intensity={0.4} />
        <directionalLight
          position={[5, 5, 5]}
          intensity={1}
          castShadow
          shadow-mapSize={[2048, 2048]}
          shadow-camera-far={10}
          shadow-camera-left={-2}
          shadow-camera-right={2}
          shadow-camera-top={2}
          shadow-camera-bottom={-2}
        />
        <pointLight position={[-2, 2, 2]} intensity={0.5} color="#5DA9FF" />
        <pointLight position={[2, -1, 1]} intensity={0.3} color="#4CD3A1" />

        {/* Tank glass (invisible walls for visual bounds) */}
        <mesh position={[0, 0, 0]}>
          <boxGeometry args={[4, 3, 2.5]} />
          <meshPhysicalMaterial
            color="#88ccff"
            transparent
            opacity={0.08}
            roughness={0}
            metalness={0}
            side={2}
          />
        </mesh>

        {/* Features in layout order */}
        <Waterline />
        <TankFilter />
        <BlueFish />
        <Shipwreck />
        <OrangeFish />
        <Plant />
        <Pebbles />

        <OrbitControls
          enablePan={false}
          minDistance={2}
          maxDistance={6}
          maxPolarAngle={Math.PI / 2}
        />
      </Canvas>
    </div>
  );
}
