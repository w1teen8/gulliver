"use client";

import { useEffect, useMemo, useState } from "react";
import { motion, useMotionValue } from "framer-motion";
import { Plus, Minus, MoveVertical, DoorOpen } from "lucide-react";
import { getFloorMap } from "@/data/floor-maps";
import { categoryZoneColors } from "@/data/categories";
import { stores } from "@/lib/queries";
import { cn } from "@/lib/utils";
import type { MapNode } from "@/types/floor-map";

const DEFAULT_W = 120;
const DEFAULT_H = 64;
const ZONE_PADDING = 22;
const MIN_ZOOM = 1;
const MAX_ZOOM = 2.2;
const ZOOM_STEP = 0.4;

function originPoint(nodes: MapNode[], originNodeId: string) {
  const exact = nodes.find((n) => n.id === originNodeId);
  if (exact) return exact;
  return nodes.find((n) => n.type === "core")!;
}

interface Zone {
  category: string;
  color: string;
  minX: number;
  maxX: number;
  minY: number;
  maxY: number;
}

function buildZones(nodes: MapNode[]): Zone[] {
  const byCategory = new Map<string, Zone>();

  for (const node of nodes) {
    if (node.type !== "store" || !node.storeId) continue;
    const store = stores.find((s) => s.id === node.storeId);
    if (!store) continue;

    const w = node.width ?? DEFAULT_W;
    const h = node.height ?? DEFAULT_H;
    const left = node.x - w / 2 - ZONE_PADDING;
    const right = node.x + w / 2 + ZONE_PADDING;
    const top = node.y - h / 2 - ZONE_PADDING;
    const bottom = node.y + h / 2 + ZONE_PADDING;

    const existing = byCategory.get(store.category);
    if (!existing) {
      byCategory.set(store.category, {
        category: store.category,
        color: categoryZoneColors[store.category] ?? "220 10% 50%",
        minX: left,
        maxX: right,
        minY: top,
        maxY: bottom,
      });
    } else {
      existing.minX = Math.min(existing.minX, left);
      existing.maxX = Math.max(existing.maxX, right);
      existing.minY = Math.min(existing.minY, top);
      existing.maxY = Math.max(existing.maxY, bottom);
    }
  }

  return [...byCategory.values()];
}

export function FloorMap({
  floorId,
  originNodeId,
  destinationStoreId,
  onSelectStore,
}: {
  floorId: string;
  originNodeId: string;
  destinationStoreId: string | null;
  onSelectStore: (storeId: string) => void;
}) {
  const [zoom, setZoom] = useState(MIN_ZOOM);
  const panX = useMotionValue(0);
  const panY = useMotionValue(0);
  const floorMap = getFloorMap(floorId);

  const zones = useMemo(() => (floorMap ? buildZones(floorMap.nodes) : []), [floorMap]);

  const destinationStoreIdForReset = destinationStoreId;
  useEffect(() => {
    panX.set(0);
    panY.set(0);
  }, [floorId, destinationStoreIdForReset, zoom === MIN_ZOOM, panX, panY]);

  if (!floorMap) return null;
  const { viewBox, nodes } = floorMap;

  const destinationNode = nodes.find((n) => n.storeId === destinationStoreId);
  const origin = originPoint(nodes, originNodeId);
  const showRoute = Boolean(destinationNode);

  let pathD = "";
  if (destinationNode) {
    const midY = (origin.y + destinationNode.y) / 2;
    pathD = `M ${origin.x} ${origin.y} L ${origin.x} ${midY} L ${destinationNode.x} ${midY} L ${destinationNode.x} ${destinationNode.y}`;
  }

  const focus = destinationNode ?? { x: viewBox.width / 2, y: viewBox.height / 2 };
  const cx = viewBox.width / 2;
  const cy = viewBox.height / 2;
  const groupTransform = `translate(${cx} ${cy}) scale(${zoom}) translate(${-focus.x} ${-focus.y})`;
  const isZoomed = zoom > MIN_ZOOM;
  const panRange = (zoom - MIN_ZOOM) * 180;

  return (
    <div className="relative overflow-hidden bg-surface">
      <motion.div
        className={cn("h-[420px] w-full", isZoomed && "cursor-grab touch-none active:cursor-grabbing")}
        drag={isZoomed}
        dragElastic={0.15}
        dragMomentum={false}
        dragConstraints={{ left: -panRange, right: panRange, top: -panRange, bottom: panRange }}
        style={{ x: panX, y: panY }}
      >
      <svg
        viewBox={`0 0 ${viewBox.width} ${viewBox.height}`}
        className="h-[420px] w-full"
        role="img"
        aria-label={`Схема поверху ${floorId}`}
      >
        <rect x={0} y={0} width={viewBox.width} height={viewBox.height} fill="hsl(var(--surface))" />

        <g style={{ transform: groupTransform, transition: "transform 0.4s cubic-bezier(0.16, 1, 0.3, 1)" }}>
          {zones.map((zone) => {
            const cxZone = (zone.minX + zone.maxX) / 2;
            const cyZone = (zone.minY + zone.maxY) / 2;
            return (
              <line
                key={`${zone.category}-link`}
                x1={origin.x}
                y1={origin.y}
                x2={cxZone}
                y2={cyZone}
                stroke={`hsl(${zone.color} / 0.3)`}
                strokeWidth={1.5}
                strokeDasharray="3 6"
                vectorEffect="non-scaling-stroke"
              />
            );
          })}

          {zones.map((zone) => (
            <rect
              key={zone.category}
              x={zone.minX}
              y={zone.minY}
              width={zone.maxX - zone.minX}
              height={zone.maxY - zone.minY}
              rx={28}
              fill={`hsl(${zone.color} / 0.14)`}
              stroke={`hsl(${zone.color} / 0.4)`}
              strokeWidth={1.5}
              vectorEffect="non-scaling-stroke"
            />
          ))}

          {showRoute && (
            <motion.path
              key={`${originNodeId}-${destinationStoreId}`}
              d={pathD}
              fill="none"
              stroke="hsl(var(--accent))"
              strokeWidth={5}
              strokeLinecap="round"
              strokeLinejoin="round"
              vectorEffect="non-scaling-stroke"
              initial={{ pathLength: 0, opacity: 0 }}
              animate={{ pathLength: 1, opacity: 1 }}
              transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            />
          )}

          {nodes.map((node) => {
            if (node.type === "core") {
              return (
                <g key={node.id}>
                  <circle cx={node.x} cy={node.y} r={15} fill="hsl(var(--primary) / 0.12)" stroke="hsl(var(--primary))" strokeWidth={1.5} vectorEffect="non-scaling-stroke" />
                  <foreignObject x={node.x - 7} y={node.y - 7} width={14} height={14}>
                    <MoveVertical className="h-3.5 w-3.5 text-primary" />
                  </foreignObject>
                </g>
              );
            }

            if (node.type === "entrance") {
              return (
                <g key={node.id}>
                  <circle cx={node.x} cy={node.y} r={13} fill="hsl(var(--success) / 0.14)" stroke="hsl(var(--success))" strokeWidth={1.5} vectorEffect="non-scaling-stroke" />
                  <foreignObject x={node.x - 6.5} y={node.y - 6.5} width={13} height={13}>
                    <DoorOpen className="h-3 w-3 text-success" />
                  </foreignObject>
                </g>
              );
            }

            const store = stores.find((s) => s.id === node.storeId);
            const isDestination = node.storeId === destinationStoreId;
            const color = store ? categoryZoneColors[store.category] ?? "220 10% 50%" : "220 10% 50%";

            return (
              <g key={node.id} className="cursor-pointer" onClick={() => node.storeId && onSelectStore(node.storeId)}>
                <circle
                  cx={node.x}
                  cy={node.y}
                  r={isDestination ? 10 : 6}
                  fill={isDestination ? "hsl(var(--primary))" : `hsl(${color})`}
                  stroke="white"
                  strokeWidth={isDestination ? 3 : 1.75}
                  vectorEffect="non-scaling-stroke"
                />
                {isDestination && (
                  <motion.circle
                    cx={node.x}
                    cy={node.y}
                    r={10}
                    fill="none"
                    stroke="hsl(var(--primary))"
                    strokeWidth={2}
                    vectorEffect="non-scaling-stroke"
                    initial={{ scale: 0.8, opacity: 0.7 }}
                    animate={{ scale: [0.8, 1.8, 0.8], opacity: [0.7, 0, 0.7] }}
                    transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
                  />
                )}
                {isDestination && (
                  <foreignObject x={node.x - 70} y={node.y - 44} width={140} height={26}>
                    <div className="mx-auto w-fit max-w-full truncate rounded-full bg-primary px-3 py-1 text-center text-[11px] font-semibold text-primary-foreground shadow-float">
                      {node.label}
                    </div>
                  </foreignObject>
                )}
              </g>
            );
          })}

          {origin.type !== "store" && (
            <circle
              cx={origin.x}
              cy={origin.y}
              r={9}
              fill="hsl(var(--card))"
              stroke="hsl(var(--primary))"
              strokeWidth={3}
              vectorEffect="non-scaling-stroke"
            />
          )}
        </g>
      </svg>
      </motion.div>

      <div className="absolute left-3 top-3 flex flex-col overflow-hidden rounded-xl border border-border/60 bg-card shadow-soft">
        <button
          aria-label="Наблизити"
          onClick={() => setZoom((z) => Math.min(MAX_ZOOM, +(z + ZOOM_STEP).toFixed(2)))}
          className="flex h-9 w-9 items-center justify-center border-b border-border/60 text-foreground transition-colors hover:bg-muted disabled:opacity-40"
          disabled={zoom >= MAX_ZOOM}
        >
          <Plus className="h-4 w-4" />
        </button>
        <button
          aria-label="Віддалити"
          onClick={() => setZoom((z) => Math.max(MIN_ZOOM, +(z - ZOOM_STEP).toFixed(2)))}
          className="flex h-9 w-9 items-center justify-center text-foreground transition-colors hover:bg-muted disabled:opacity-40"
          disabled={zoom <= MIN_ZOOM}
        >
          <Minus className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
}
