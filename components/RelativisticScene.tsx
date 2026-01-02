"use client";

import { useFrame } from "@react-three/fiber";
import { Stars } from "@react-three/drei";
import { useRef, useMemo } from "react";
import * as THREE from "three";
import {
  aberrationAngle,
  dopplerFactor,
  dopplerToHueShift,
  dopplerToBrightness,
} from "@/utils/relativity";

interface RelativisticSceneProps {
  velocity: number; // v as fraction of c
}

export default function RelativisticScene({ velocity }: RelativisticSceneProps) {
  const groupRef = useRef<THREE.Group>(null);

  useFrame(() => {
    if (!groupRef.current) return;

    // Find the Points object in the group
    groupRef.current.traverse((child) => {
      if (child instanceof THREE.Points) {
        const points = child;
        const positions = points.geometry.attributes.position;
        
        // Create color attribute if it doesn't exist
        if (!points.geometry.attributes.color) {
          const colors = new Float32Array(positions.count * 3);
          points.geometry.setAttribute('color', new THREE.BufferAttribute(colors, 3));
        }
        
        const colors = points.geometry.attributes.color;

        // Update each star based on relativistic effects
        for (let i = 0; i < positions.count; i++) {
          const x = positions.getX(i);
          const y = positions.getY(i);
          const z = positions.getZ(i);

          // Calculate angle from forward direction
          const distance = Math.sqrt(x * x + y * y + z * z);
          if (distance === 0) continue;
          
          const thetaRest = Math.acos(z / distance); // 0 = forward, π = backward

          // Apply relativistic aberration
          const thetaPrime = aberrationAngle(thetaRest, velocity);

          // Calculate Doppler shift
          const doppler = dopplerFactor(thetaPrime, velocity);

          // Update color based on Doppler shift
          const hueShift = dopplerToHueShift(doppler);
          const brightness = dopplerToBrightness(doppler);

          // Convert to RGB (simplified - in production, use proper HSV->RGB)
          const baseHue = 200; // Blue-white star color
          const newHue = (baseHue + hueShift + 360) % 360;
          const h = newHue / 360;
          const s = 0.3;
          const v = Math.min(1, brightness * 0.8);

          // HSV to RGB conversion
          const c = v * s;
          const x_rgb = c * (1 - Math.abs(((h * 6) % 2) - 1));
          const m = v - c;

          let r = 0, g = 0, b = 0;
          if (h < 1/6) {
            r = c; g = x_rgb; b = 0;
          } else if (h < 2/6) {
            r = x_rgb; g = c; b = 0;
          } else if (h < 3/6) {
            r = 0; g = c; b = x_rgb;
          } else if (h < 4/6) {
            r = 0; g = x_rgb; b = c;
          } else if (h < 5/6) {
            r = x_rgb; g = 0; b = c;
          } else {
            r = c; g = 0; b = x_rgb;
          }

          colors.setXYZ(i, r + m, g + m, b + m);
        }

        colors.needsUpdate = true;
      }
    });
  });

  return (
    <group ref={groupRef}>
      <ambientLight intensity={0.1} />
      <Stars
        radius={1000}
        depth={50}
        count={5000}
        factor={4}
        saturation={0.5}
        fade
      />
    </group>
  );
}

