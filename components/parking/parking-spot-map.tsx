"use client";

import { motion } from "framer-motion";
import { MoveVertical, MapPin } from "lucide-react";
import type { SavedParkingSpot } from "@/types/parking";

const sectorCenters: Record<string, { x: number; y: number }> = {
  A: { x: 90, y: 70 },
  B: { x: 210, y: 70 },
  C: { x: 90, y: 155 },
  D: { x: 210, y: 155 },
};

function jitter(seed: string, range: number) {
  const code = seed.split("").reduce((acc, c) => acc + c.charCodeAt(0), 0);
  return ((code % 20) / 20 - 0.5) * range;
}

export function ParkingSpotMap({ spot }: { spot: SavedParkingSpot }) {
  const center = sectorCenters[spot.sector] ?? sectorCenters.A;
  const pin = { x: center.x + jitter(spot.spot, 40), y: center.y + jitter(spot.sector + spot.spot, 30) };
  const core = { x: 150, y: 24 };
  const midY = (core.y + pin.y) / 2;
  const pathD = `M ${core.x} ${core.y} L ${core.x} ${midY} L ${pin.x} ${midY} L ${pin.x} ${pin.y}`;

  return (
    <div className="overflow-hidden rounded-2xl border border-border/60 bg-surface shadow-soft">
      <svg viewBox="0 0 300 200" className="h-56 w-full">
        {Object.entries(sectorCenters).map(([key, c]) => (
          <g key={key}>
            <rect
              x={c.x - 55}
              y={c.y - 45}
              width={110}
              height={90}
              rx={14}
              fill={key === spot.sector ? "hsl(var(--accent) / 0.12)" : "hsl(var(--muted) / 0.5)"}
              stroke={key === spot.sector ? "hsl(var(--accent))" : "hsl(var(--border))"}
              strokeWidth={key === spot.sector ? 2 : 1.25}
            />
            <text x={c.x} y={c.y + 4} textAnchor="middle" fontSize={13} fontWeight={700} fill="hsl(var(--muted-foreground))">
              Сектор {key}
            </text>
          </g>
        ))}

        <motion.path
          d={pathD}
          fill="none"
          stroke="hsl(var(--accent))"
          strokeWidth={3}
          strokeLinecap="round"
          strokeLinejoin="round"
          initial={{ pathLength: 0, opacity: 0 }}
          animate={{ pathLength: 1, opacity: 1 }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
        />

        <g>
          <circle cx={core.x} cy={core.y} r={13} fill="hsl(var(--primary) / 0.15)" stroke="hsl(var(--primary))" strokeWidth={1.5} />
          <foreignObject x={core.x - 7} y={core.y - 7} width={14} height={14}>
            <MoveVertical className="h-3.5 w-3.5 text-primary" />
          </foreignObject>
        </g>

        <motion.g
          initial={{ scale: 0.7, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ delay: 0.3, duration: 0.4 }}
        >
          <foreignObject x={pin.x - 11} y={pin.y - 24} width={22} height={22}>
            <MapPin className="h-[22px] w-[22px] fill-accent text-accent-foreground drop-shadow" />
          </foreignObject>
        </motion.g>
      </svg>
    </div>
  );
}
