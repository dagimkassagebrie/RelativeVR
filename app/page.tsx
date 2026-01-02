"use client";

import { Canvas } from "@react-three/fiber";
import { OrbitControls, Stars } from "@react-three/drei";
import { useState } from "react";
import RelativisticScene from "@/components/RelativisticScene";
import VelocityControl from "@/components/VelocityControl";
import HUD from "@/components/HUD";

export default function Home() {
  const [velocity, setVelocity] = useState(0); // v as fraction of c

  return (
    <main className="w-screen h-screen relative bg-black overflow-hidden">
      {/* 3D Scene */}
      <Canvas camera={{ position: [0, 0, 0], fov: 75 }}>
        <RelativisticScene velocity={velocity} />
      </Canvas>

      {/* HUD Overlay */}
      <HUD velocity={velocity} />

      {/* Controls */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-10">
        <VelocityControl velocity={velocity} onVelocityChange={setVelocity} />
      </div>
    </main>
  );
}
