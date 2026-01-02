"use client";

interface VelocityControlProps {
  velocity: number;
  onVelocityChange: (v: number) => void;
}

export default function VelocityControl({
  velocity,
  onVelocityChange,
}: VelocityControlProps) {
  return (
    <div className="bg-black/70 backdrop-blur-sm rounded-lg p-6 min-w-[400px]">
      <div className="space-y-4">
        <div className="flex items-center justify-between text-white">
          <label className="text-sm font-medium">Velocity</label>
          <span className="text-lg font-mono">
            {(velocity * 100).toFixed(2)}% c
          </span>
        </div>
        
        <input
          type="range"
          min="0"
          max="0.99999"
          step="0.001"
          value={velocity}
          onChange={(e) => onVelocityChange(parseFloat(e.target.value))}
          className="w-full h-2 bg-gray-700 rounded-lg appearance-none cursor-pointer accent-blue-500"
        />
        
        <div className="flex gap-2">
          <button
            onClick={() => onVelocityChange(Math.max(0, velocity - 0.1))}
            className="flex-1 px-4 py-2 bg-gray-700 hover:bg-gray-600 text-white rounded transition"
          >
            -10%
          </button>
          <button
            onClick={() => onVelocityChange(Math.min(0.99999, velocity + 0.1))}
            className="flex-1 px-4 py-2 bg-gray-700 hover:bg-gray-600 text-white rounded transition"
          >
            +10%
          </button>
          <button
            onClick={() => onVelocityChange(0)}
            className="px-4 py-2 bg-gray-700 hover:bg-gray-600 text-white rounded transition"
          >
            Reset
          </button>
        </div>
      </div>
    </div>
  );
}

