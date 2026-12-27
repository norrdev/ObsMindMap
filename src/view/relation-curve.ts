import type { Point, Rect } from "@markmap/core";

const HEAD_LENGTH = 9;
const HEAD_HALF_WIDTH = 5;

export interface RelationCurve {
  path: string;
  /** Points of the arrowhead triangle */
  head: string;
  /** Farthest point of the arc, to keep it in view */
  peak: Point;
}

/**
 * An arc between two topics that bows clear of both. Topics side by side are joined over
 * their top edges, or under their bottom edges in the lower half of the map, where that
 * is the shorter way out of the tree. Topics above each other are joined on the right.
 */
export function relationCurve(from: Rect, to: Rect, map: Rect): RelationCurve {
  const start = { x: from.x + from.width / 2, y: from.y + from.height / 2 };
  const end = { x: to.x + to.width / 2, y: to.y + to.height / 2 };
  const dx = Math.abs(end.x - start.x);
  const dy = Math.abs(end.y - start.y);
  const apart = from.x + from.width < to.x || to.x + to.width < from.x;
  const bow = Math.min(240, Math.max(40, Math.hypot(dx, dy) * 0.55));

  if (apart && dx >= dy) {
    const isLower = (start.y + end.y) / 2 > map.y + map.height / 2;
    const side = isLower ? 1 : -1;
    const fromY = isLower ? from.y + from.height : from.y;
    const toY = isLower ? to.y + to.height : to.y;
    const base = toY + side * HEAD_LENGTH;
    const far = side * (Math.max(side * fromY, side * toY) + bow);
    return {
      path: `M${start.x},${fromY}C${start.x},${far} ${end.x},${far} ${end.x},${base}`,
      head: `${end.x},${toY} ${end.x - HEAD_HALF_WIDTH},${base} ${end.x + HEAD_HALF_WIDTH},${base}`,
      peak: { x: (start.x + end.x) / 2, y: far - (side * bow) / 4 },
    };
  }

  const fromRight = from.x + from.width;
  const toRight = to.x + to.width;
  const base = toRight + HEAD_LENGTH;
  const right = Math.max(fromRight, toRight) + bow;
  return {
    path: `M${fromRight},${start.y}C${right},${start.y} ${right},${end.y} ${base},${end.y}`,
    head: `${toRight},${end.y} ${base},${end.y - HEAD_HALF_WIDTH} ${base},${end.y + HEAD_HALF_WIDTH}`,
    peak: { x: right - bow / 4, y: (start.y + end.y) / 2 },
  };
}
