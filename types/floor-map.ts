export type MapNodeType = "entrance" | "core" | "store";

export interface MapNode {
  id: string;
  type: MapNodeType;
  x: number;
  y: number;
  label: string;
  /** For "store" nodes, the linked Store.id */
  storeId?: string;
  width?: number;
  height?: number;
}

export interface FloorMap {
  floorId: string;
  viewBox: { width: number; height: number };
  nodes: MapNode[];
}
