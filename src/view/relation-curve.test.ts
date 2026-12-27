import { expect, test } from "bun:test";
import { relationCurve } from "./relation-curve.ts";

const box = (x: number, y: number) => ({ x, y, width: 100, height: 30 });

const map = { x: 0, y: 0, width: 600, height: 600 };

test("arcs over topics that are side by side and ends at the target's top", () => {
  const { head, peak } = relationCurve(box(0, 0), box(400, 50), map);
  expect(head.startsWith("450,50 ")).toBe(true);
  expect(peak.y).toBeLessThan(0);
});

test("arcs under topics in the lower half of the map", () => {
  const { head, peak } = relationCurve(box(0, 500), box(400, 550), map);
  expect(head.startsWith("450,580 ")).toBe(true);
  expect(peak.y).toBeGreaterThan(580);
});

test("goes around the right of topics above each other", () => {
  const { head, peak } = relationCurve(box(0, 0), box(20, 200), map);
  expect(head.startsWith("120,215 ")).toBe(true);
  expect(peak.x).toBeGreaterThan(120);
});
