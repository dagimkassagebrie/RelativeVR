"use client";

import { getGamma, properTime } from "@/utils/relativity";
import { useEffect, useState } from "react";

interface HUDProps {
  velocity: number;
}

export default function HUD({ velocity }: HUDProps) {
  const [elapsedTime, setElapsedTime] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setElapsedTime((prev) => prev + 0.1);
    }, 100);

    return () => clearInterval(interval);
  }, []);

  const gamma = getGamma(velocity);
  const properTimeElapsed = properTime(elapsedTime, velocity);

  return (
    <div className="absolute top-8 left-8 z-10 text-white font-mono">
      <div className="bg-black/70 backdrop-blur-sm rounded-lg p-4 space-y-2">
        <div className="text-sm">
          <span className="text-gray-400">v:</span>{" "}
          <span className="text-blue-400">{(velocity * 100).toFixed(2)}% c</span>
        </div>
        <div className="text-sm">
          <span className="text-gray-400">γ (gamma):</span>{" "}
          <span className="text-purple-400">{gamma.toFixed(2)}</span>
        </div>
        <div className="text-sm">
          <span className="text-gray-400">Proper Time:</span>{" "}
          <span className="text-green-400">{properTimeElapsed.toFixed(1)}s</span>
        </div>
        <div className="text-sm">
          <span className="text-gray-400">Earth Time:</span>{" "}
          <span className="text-yellow-400">{elapsedTime.toFixed(1)}s</span>
        </div>
      </div>
    </div>
  );
}

