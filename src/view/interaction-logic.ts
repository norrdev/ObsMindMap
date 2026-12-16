import { findNodeLocation, type DropPosition } from "../document/ops.ts";
import type { MindMapDoc } from "../document/types.ts";
import type { MarkmapLayoutName } from "./renderer.ts";

export interface KeyInput {
  key: string;
  metaKey: boolean;
  ctrlKey: boolean;
  shiftKey: boolean;
}

export type KeyboardIntent =
  | { type: "undo" }
  | { type: "redo" }
  | { type: "toggle-checkbox"; nodeId: string }
  | { type: "copy"; nodeId: string }
  | { type: "cut"; nodeId: string }
  | { type: "paste"; nodeId: string }
  | { type: "add-child"; nodeId: string }
  | { type: "add-sibling"; nodeId: string }
  | { type: "edit"; nodeId: string }
  | { type: "delete"; nodeId: string }
  | { type: "select"; nodeId: string };

export const LONG_PRESS_MS = 500;
export const LONG_PRESS_MOVE_THRESHOLD_PX = 10;

export function isLongPressMoveExceeded(dx: number, dy: number): boolean {
  return Math.hypot(dx, dy) > LONG_PRESS_MOVE_THRESHOLD_PX;
}

export type MobileNodeAction = "add-child" | "add-sibling" | "edit" | "menu";

export function getMobileNodeActions(isRoot: boolean): MobileNodeAction[] {
  return isRoot
    ? ["add-child", "edit", "menu"]
    : ["add-child", "add-sibling", "edit", "menu"];
}

export function shouldStartNodeDrag(
  pointerType: string,
  button: number,
  isEditing: boolean,
): boolean {
  return pointerType !== "touch" && button === 0 && !isEditing;
}

export function computeDropPosition(
  relX: number,
  relY: number,
  isRoot: boolean,
  layout: MarkmapLayoutName = "tree",
): DropPosition {
  if (isRoot) return "child";
  const ratio = layout === "org-chart" ? relX : relY;
  if (ratio < 0.25) return "before";
  if (ratio > 0.75) return "after";
  return "child";
}

export function resolveKeyboardIntent(
  e: KeyInput,
  doc: MindMapDoc,
  selectedId: string | null,
): KeyboardIntent | null {
  const mod = e.metaKey || e.ctrlKey;
  const key = e.key;

  if (mod && key.toLowerCase() === "z") {
    return e.shiftKey ? { type: "redo" } : { type: "undo" };
  }
  if (mod && key.toLowerCase() === "y") {
    return { type: "redo" };
  }

  const activeId = selectedId ?? doc.root.id;
  const loc = findNodeLocation(doc.root, activeId);
  if (!loc) return null;

  if (mod && key === "Enter")
    return { type: "toggle-checkbox", nodeId: activeId };
  if (mod && key.toLowerCase() === "c")
    return { type: "copy", nodeId: activeId };
  if (mod && key.toLowerCase() === "x")
    return { type: "cut", nodeId: activeId };
  if (mod && key.toLowerCase() === "v")
    return { type: "paste", nodeId: activeId };

  switch (key) {
    case "Tab":
    case "Insert":
      return { type: "add-child", nodeId: activeId };
    case "Enter":
      return activeId === doc.root.id
        ? { type: "add-child", nodeId: activeId }
        : { type: "add-sibling", nodeId: activeId };
    case "F2":
      return { type: "edit", nodeId: activeId };
    case "Delete":
    case "Backspace":
      return activeId !== doc.root.id
        ? { type: "delete", nodeId: activeId }
        : null;
    case "ArrowLeft":
      return loc.parent ? { type: "select", nodeId: loc.parent.id } : null;
    case "ArrowRight":
      return loc.node.foldMode === "none" && loc.node.children.length > 0
        ? { type: "select", nodeId: loc.node.children[0]!.id }
        : null;
    case "ArrowUp":
      return loc.parent && loc.index > 0
        ? { type: "select", nodeId: loc.parent.children[loc.index - 1]!.id }
        : null;
    case "ArrowDown":
      return loc.parent && loc.index < loc.parent.children.length - 1
        ? { type: "select", nodeId: loc.parent.children[loc.index + 1]!.id }
        : null;
    default:
      return null;
  }
}
