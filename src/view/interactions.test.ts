import { describe, expect, test } from "bun:test";
import { parseMarkdown } from "../document/parser.ts";
import {
  computeDropPosition,
  getMobileNodeActions,
  isLongPressMoveExceeded,
  LONG_PRESS_MOVE_THRESHOLD_PX,
  resolveKeyboardIntent,
  shouldStartNodeDrag,
  type KeyInput,
} from "./interaction-logic.ts";

function key(k: string, mods: Partial<KeyInput> = {}): KeyInput {
  return {
    key: k,
    metaKey: mods.metaKey ?? false,
    ctrlKey: mods.ctrlKey ?? false,
    shiftKey: mods.shiftKey ?? false,
  };
}

describe("shouldStartNodeDrag", () => {
  test("blocks touch pointers, non-primary buttons, and active editing while allowing mouse and pen", () => {
    expect(shouldStartNodeDrag("mouse", 0, false)).toBe(true);
    expect(shouldStartNodeDrag("pen", 0, false)).toBe(true);
    expect(shouldStartNodeDrag("touch", 0, false)).toBe(false);
    expect(shouldStartNodeDrag("mouse", 2, false)).toBe(false);
    expect(shouldStartNodeDrag("mouse", 0, true)).toBe(false);
  });
  test("flags touch movement beyond the long-press threshold", () => {
    expect(isLongPressMoveExceeded(0, 0)).toBe(false);
    expect(isLongPressMoveExceeded(LONG_PRESS_MOVE_THRESHOLD_PX, 0)).toBe(
      false,
    );
    expect(isLongPressMoveExceeded(8, 8)).toBe(true);
    expect(isLongPressMoveExceeded(0, LONG_PRESS_MOVE_THRESHOLD_PX + 1)).toBe(
      true,
    );
  });
  test("omits add-sibling on root and includes all quick actions on non-root nodes", () => {
    expect(getMobileNodeActions(true)).toEqual(["add-child", "edit", "menu"]);
    expect(getMobileNodeActions(false)).toEqual([
      "add-child",
      "add-sibling",
      "edit",
      "menu",
    ]);
  });
});

describe("computeDropPosition", () => {
  test("maps top/middle/bottom zones in tree and two-sided layouts and forces child on root", () => {
    expect(computeDropPosition(0.5, 0.1, false, "tree")).toBe("before");
    expect(computeDropPosition(0.5, 0.5, false, "tree")).toBe("child");
    expect(computeDropPosition(0.5, 0.9, false, "two-sided")).toBe("after");
    expect(computeDropPosition(0.1, 0.05, true, "tree")).toBe("child");
    expect(computeDropPosition(0.9, 0.95, true, "org-chart")).toBe("child");
  });

  test("maps left/middle/right zones in org-chart layout", () => {
    expect(computeDropPosition(0.1, 0.5, false, "org-chart")).toBe("before");
    expect(computeDropPosition(0.5, 0.1, false, "org-chart")).toBe("child");
    expect(computeDropPosition(0.9, 0.5, false, "org-chart")).toBe("after");
  });
});

describe("resolveKeyboardIntent", () => {
  const doc = parseMarkdown("# Root\n- A\n  - A1\n- B\n");
  const root = doc.root;
  const a = root.children[0]!;
  const a1 = a.children[0]!;
  const b = root.children[1]!;

  test("navigates parent, first child, and siblings via arrow keys", () => {
    expect(resolveKeyboardIntent(key("ArrowRight"), doc, root.id)).toEqual({
      type: "select",
      nodeId: a.id,
    });
    expect(resolveKeyboardIntent(key("ArrowDown"), doc, a.id)).toEqual({
      type: "select",
      nodeId: b.id,
    });
    expect(resolveKeyboardIntent(key("ArrowUp"), doc, b.id)).toEqual({
      type: "select",
      nodeId: a.id,
    });
    expect(resolveKeyboardIntent(key("ArrowLeft"), doc, a1.id)).toEqual({
      type: "select",
      nodeId: a.id,
    });
    expect(resolveKeyboardIntent(key("ArrowLeft"), doc, root.id)).toBeNull();
  });

  test("does not descend into hidden children when node is folded", () => {
    const foldedDoc = parseMarkdown(
      "# Root\n- Folded\n  <!-- markmap: fold -->\n  - Hidden\n",
    );
    const folded = foldedDoc.root.children[0]!;
    expect(
      resolveKeyboardIntent(key("ArrowRight"), foldedDoc, folded.id),
    ).toBeNull();
  });

  test("handles add, edit, delete, checkbox, clipboard, and undo/redo shortcuts", () => {
    expect(resolveKeyboardIntent(key("Tab"), doc, a.id)).toEqual({
      type: "add-child",
      nodeId: a.id,
    });
    expect(resolveKeyboardIntent(key("Enter"), doc, a.id)).toEqual({
      type: "add-sibling",
      nodeId: a.id,
    });
    expect(resolveKeyboardIntent(key("Enter"), doc, root.id)).toEqual({
      type: "add-child",
      nodeId: root.id,
    });
    expect(resolveKeyboardIntent(key("F2"), doc, a.id)).toEqual({
      type: "edit",
      nodeId: a.id,
    });
    expect(resolveKeyboardIntent(key("Delete"), doc, a.id)).toEqual({
      type: "delete",
      nodeId: a.id,
    });
    expect(resolveKeyboardIntent(key("Delete"), doc, root.id)).toBeNull();
    expect(
      resolveKeyboardIntent(key("Enter", { metaKey: true }), doc, a.id),
    ).toEqual({
      type: "toggle-checkbox",
      nodeId: a.id,
    });
    expect(
      resolveKeyboardIntent(key("c", { ctrlKey: true }), doc, a.id),
    ).toEqual({
      type: "copy",
      nodeId: a.id,
    });
    expect(
      resolveKeyboardIntent(key("x", { metaKey: true }), doc, a.id),
    ).toEqual({
      type: "cut",
      nodeId: a.id,
    });
    expect(
      resolveKeyboardIntent(key("v", { metaKey: true }), doc, a.id),
    ).toEqual({
      type: "paste",
      nodeId: a.id,
    });
    expect(
      resolveKeyboardIntent(key("z", { metaKey: true }), doc, a.id),
    ).toEqual({
      type: "undo",
    });
    expect(
      resolveKeyboardIntent(
        key("z", { metaKey: true, shiftKey: true }),
        doc,
        a.id,
      ),
    ).toEqual({ type: "redo" });
    expect(
      resolveKeyboardIntent(key("y", { ctrlKey: true }), doc, a.id),
    ).toEqual({
      type: "redo",
    });
  });
});
