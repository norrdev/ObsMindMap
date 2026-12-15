import { afterEach, describe, expect, test } from "bun:test";
import { syncFoldIdsToDoc } from "../document/ops.ts";
import { parseMarkdown } from "../document/parser.ts";
import { serializeMarkdown } from "../document/serializer.ts";
import type { MarkmapLayoutName, MarkmapThemeName } from "./renderer.ts";
import { CanvasToolbar } from "./toolbar.ts";

class FakeElement {
  tagName: string;
  className = "";
  type = "";
  title = "";
  textContent = "";
  value = "";
  disabled = false;
  children: FakeElement[] = [];
  attrs = new Map<string, string>();
  listeners = new Map<
    string,
    Array<(e: { stopPropagation: () => void }) => void>
  >();
  removed = false;

  constructor(tagName: string) {
    this.tagName = tagName.toLowerCase();
  }

  appendChild(child: FakeElement): FakeElement {
    this.children.push(child);
    return child;
  }

  setAttribute(name: string, val: string): void {
    this.attrs.set(name, val);
  }

  addEventListener(
    type: string,
    fn: (e: { stopPropagation: () => void }) => void,
  ): void {
    const list = this.listeners.get(type) ?? [];
    list.push(fn);
    this.listeners.set(type, list);
  }

  dispatch(type: string): void {
    for (const fn of this.listeners.get(type) ?? []) {
      fn({ stopPropagation: () => {} });
    }
  }

  remove(): void {
    this.removed = true;
  }
}

const origDocument = globalThis.document;

afterEach(() => {
  globalThis.document = origDocument;
});

describe("CanvasToolbar DOM wiring", () => {
  test("dispatches theme/layout changes and syncs values via updateViewOptions", () => {
    globalThis.document = {
      createElement: (tag: string) => new FakeElement(tag),
    } as unknown as Document;

    const container = new FakeElement("div");
    const themes: MarkmapThemeName[] = [];
    const layouts: MarkmapLayoutName[] = [];
    let foldAllCount = 0;
    let unfoldAllCount = 0;

    const toolbar = new CanvasToolbar(container as unknown as HTMLElement, {
      onFit: () => {},
      onZoomIn: () => {},
      onZoomOut: () => {},
      onFoldAll: () => foldAllCount++,
      onUnfoldAll: () => unfoldAllCount++,
      onUndo: () => {},
      onRedo: () => {},
      onThemeChange: (t) => themes.push(t),
      onLayoutChange: (l) => layouts.push(l),
    });

    const toolbarEl = container.children[0]!;
    const selects = toolbarEl.children.filter((el) => el.tagName === "select");
    expect(selects.length).toBe(2);

    const themeSelect = selects[0]!;
    const layoutSelect = selects[1]!;

    toolbar.updateViewOptions("cards", "two-sided");
    expect(themeSelect.value).toBe("cards");
    expect(layoutSelect.value).toBe("two-sided");

    themeSelect.value = "minimal";
    themeSelect.dispatch("change");
    layoutSelect.value = "org-chart";
    layoutSelect.dispatch("change");

    expect(themes).toEqual(["minimal"]);
    expect(layouts).toEqual(["org-chart"]);

    const foldBtn = toolbarEl.children.find((el) => el.textContent === "Fold")!;
    const unfoldBtn = toolbarEl.children.find(
      (el) => el.textContent === "Unfold",
    )!;
    foldBtn.dispatch("click");
    unfoldBtn.dispatch("click");
    expect(foldAllCount).toBe(1);
    expect(unfoldAllCount).toBe(1);

    toolbar.destroy();
    expect(toolbarEl.removed).toBe(true);
  });
});

describe("syncFoldIdsToDoc canvas fold persistence", () => {
  test("persists single fold, unfold, and foldAll expand push-down from canvas fold sets", () => {
    const doc = parseMarkdown(
      "# Root\n## Section\n<!-- markmap: foldAll -->\n- Branch\n  - Deep\n## Other\n- Item\n",
    );
    const section = doc.root.children[0]!;
    const branch = section.children[0]!;
    const other = doc.root.children[1]!;

    // Expanding Section in canvas leaves Branch folded, and folding Other adds `fold`
    const changed = syncFoldIdsToDoc(doc, new Set([branch.id, other.id]));
    expect(changed).toBe(true);
    expect(section.foldMode).toBe("none");
    expect(branch.foldMode).toBe("foldAll");
    expect(other.foldMode).toBe("fold");
    expect(serializeMarkdown(doc)).toBe(
      "# Root\n## Section\n- Branch\n  <!-- markmap: foldAll -->\n  - Deep\n## Other\n<!-- markmap: fold -->\n- Item\n",
    );

    // Repeating with the same fold set is a no-op
    expect(syncFoldIdsToDoc(doc, new Set([branch.id, other.id]))).toBe(false);
  });
});
