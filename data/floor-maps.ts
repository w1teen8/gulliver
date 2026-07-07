import type { FloorMap } from "@/types/floor-map";

const VB = { width: 320, height: 440 };

const core = { id: "core", type: "core" as const, x: 160, y: 46, label: "Ескалатори / ліфт" };
const entranceMain = {
  id: "entrance-main",
  type: "entrance" as const,
  x: 64,
  y: 404,
  label: "Головний вхід · пл. Спортивна",
};
const entranceSide = {
  id: "entrance-side",
  type: "entrance" as const,
  x: 256,
  y: 404,
  label: "Вхід з боку Кловської",
};

export const floorMaps: Record<string, FloorMap> = {
  b1: {
    floorId: "b1",
    viewBox: VB,
    nodes: [
      core,
      { id: "silpo", type: "store", storeId: "silpo", x: 160, y: 160, label: "Сільпо", width: 190, height: 130 },
      { id: "mvm-my-home", type: "store", storeId: "mvm-my-home", x: 160, y: 320, label: "МВМ My Home", width: 140, height: 80 },
    ],
  },
  f1: {
    floorId: "f1",
    viewBox: VB,
    nodes: [
      core,
      entranceMain,
      entranceSide,
      { id: "brocard", type: "store", storeId: "brocard", x: 92, y: 150, label: "BROCARD" },
      { id: "lacoste", type: "store", storeId: "lacoste", x: 228, y: 150, label: "Lacoste" },
      { id: "eldorado", type: "store", storeId: "eldorado", x: 92, y: 240, label: "Eldorado" },
      { id: "vodafone", type: "store", storeId: "vodafone", x: 228, y: 240, label: "Vodafone" },
      { id: "aroma-buro", type: "store", storeId: "aroma-buro", x: 160, y: 325, label: "AROMA BURO" },
    ],
  },
  f2: {
    floorId: "f2",
    viewBox: VB,
    nodes: [
      core,
      { id: "zadig-voltaire", type: "store", storeId: "zadig-voltaire", x: 92, y: 150, label: "Zadig & Voltaire" },
      { id: "tommy-hilfiger", type: "store", storeId: "tommy-hilfiger", x: 228, y: 150, label: "Tommy Hilfiger" },
      { id: "bershka", type: "store", storeId: "bershka", x: 92, y: 240, label: "Bershka" },
      { id: "butlers", type: "store", storeId: "butlers", x: 228, y: 240, label: "Butlers" },
      { id: "pandora", type: "store", storeId: "pandora", x: 160, y: 325, label: "Pandora" },
    ],
  },
  f3: {
    floorId: "f3",
    viewBox: VB,
    nodes: [
      core,
      { id: "bookling", type: "store", storeId: "bookling", x: 92, y: 170, label: "Bookling" },
      { id: "ua-made", type: "store", storeId: "ua-made", x: 228, y: 170, label: "UA made" },
      { id: "geekach", type: "store", storeId: "geekach", x: 160, y: 280, label: "Geekach Games" },
    ],
  },
  f4: {
    floorId: "f4",
    viewBox: VB,
    nodes: [
      core,
      { id: "original-marines", type: "store", storeId: "original-marines", x: 92, y: 150, label: "Original Marines" },
      { id: "choupette", type: "store", storeId: "choupette", x: 228, y: 150, label: "Choupette" },
      { id: "carters", type: "store", storeId: "carters", x: 92, y: 240, label: "Carter's" },
      { id: "food-court-4", type: "store", storeId: "food-court-4", x: 228, y: 250, label: "Фудкорт", width: 130, height: 100 },
    ],
  },
  f5: {
    floorId: "f5",
    viewBox: VB,
    nodes: [
      core,
      { id: "gulliver-bowling", type: "store", storeId: "gulliver-bowling", x: 160, y: 150, label: "Gulliver Bowling", width: 200, height: 100 },
      { id: "gulliveria", type: "store", storeId: "gulliveria", x: 92, y: 280, label: "ГулівериЯ" },
      { id: "cinnabon", type: "store", storeId: "cinnabon", x: 200, y: 280, label: "Cinnabon" },
      { id: "sushiya", type: "store", storeId: "sushiya", x: 92, y: 350, label: "Сушія" },
    ],
  },
  f6: {
    floorId: "f6",
    viewBox: VB,
    nodes: [core, { id: "mr-zuma", type: "store", storeId: "mr-zuma", x: 160, y: 200, label: "Mr.Zuma", width: 140, height: 90 }],
  },
  f7: {
    floorId: "f7",
    viewBox: VB,
    nodes: [
      core,
      { id: "oscar-cinema", type: "store", storeId: "oscar-cinema", x: 160, y: 210, label: "Кінотеатр «Оскар»", width: 220, height: 160 },
    ],
  },
  f8: {
    floorId: "f8",
    viewBox: VB,
    nodes: [core],
  },
};

export function getFloorMap(floorId: string): FloorMap | undefined {
  return floorMaps[floorId];
}
