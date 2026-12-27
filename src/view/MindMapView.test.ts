import { afterAll, beforeAll, describe, expect, test } from "bun:test";
import { Window } from "happy-dom";
import { Platform, type WorkspaceLeaf } from "obsidian";
import type { MindMapDoc, MindMapNode } from "../document/types.ts";
import { notices } from "../test-setup.ts";
import type { InteractionCallbacks } from "./interactions.ts";
import { MindMapView } from "./MindMapView.ts";

const win = new Window({ url: "http://localhost" });
const otherWin = new Window({ url: "http://localhost" });
const fakes: Record<string, unknown> = {
  window: win,
  document: win.document,
  CSS: win.CSS,
  ResizeObserver: win.ResizeObserver,
  SVGElement: win.SVGElement,
  requestAnimationFrame: (fn: (t: number) => void) =>
    setTimeout(() => fn(performance.now()), 0),
  cancelAnimationFrame: clearTimeout,
  // Markmap measures text on a canvas, which happy-dom does not have
  OffscreenCanvas: class {
    getContext() {
      return {
        font: "",
        measureText: (s: string) => ({ width: s.length * 7 }),
      };
    }
  },
};
const globals = globalThis as unknown as Record<string, unknown>;
const originals = new Map<string, unknown>();

beforeAll(() => {
  for (const [name, fake] of Object.entries(fakes)) {
    originals.set(name, globals[name]);
    globals[name] = fake;
  }
});
afterAll(() => {
  for (const [name, original] of originals) globals[name] = original;
});

/** The private parts the tests drive the same way a user's click or key would. */
interface ViewInternals {
  doc: MindMapDoc;
  data: string;
  contentEl: HTMLElement;
  selectedId: string | null;
  selectNode(id: string): void;
  applyUndo(): void;
  renderer: {
    mm: { foldedIds: ReadonlySet<string>; toggle(id: string): void };
    getNodeScreenRect(id: string): { x: number; y: number } | undefined;
    hitAtClient(x: number, y: number): unknown;
    zoomIn(): void;
  };
  toolbar: { el: HTMLElement };
  interactions: {
    cb: InteractionCallbacks;
    drag: { active: boolean } | null;
    startInlineEdit(id: string): void;
    startLink(id: string): void;
  };
}

const settle = () => new Promise((resolve) => setTimeout(resolve, 300));

async function openView(markdown: string) {
  const view = new MindMapView({} as WorkspaceLeaf, {
    switchLeafToMarkdown: async () => {},
  });
  await view.onOpen();
  const ui = view as unknown as ViewInternals;
  document.body.appendChild(ui.contentEl);
  view.setViewData(markdown, true);
  await settle();
  return { view, ui };
}

const editorOf = (ui: ViewInternals) =>
  ui.contentEl.querySelector<HTMLTextAreaElement>("textarea");

function pressEnter(el: HTMLElement) {
  el.dispatchEvent(
    new win.KeyboardEvent("keydown", { key: "Enter" }) as unknown as Event,
  );
}

function findByText(root: MindMapNode, text: string): MindMapNode {
  const all = [root];
  for (const node of all) all.push(...node.children);
  const found = all.find((n) => n.text === text);
  if (!found) throw new Error(`No node "${text}"`);
  return found;
}

/** Whether a drawn element of the node matches a highlight rule. */
function isHighlighted(ui: ViewInternals, id: string): boolean {
  const drawn = ui.contentEl.querySelector(`g[data-node-id="${id}"]`);
  const rule = [...ui.contentEl.querySelectorAll("style")].some(
    (s) =>
      s.textContent!.includes(`data-node-id="${id}"`) &&
      s.textContent!.includes("filter"),
  );
  return drawn !== null && (rule || drawn.classList.contains("is-selected"));
}

describe("inline editing", () => {
  test("adding a child opens the editor on the new node", async () => {
    const { ui } = await openView("# R\n- a\n");
    ui.interactions.cb.onAddChild(findByText(ui.doc.root, "a").id);
    await settle();
    expect(editorOf(ui)?.value).toBe("New node");
  });

  test("text typed while the file changes elsewhere is saved to the same node", async () => {
    const { view, ui } = await openView("# R\n- a\n- b\n");
    const b = findByText(ui.doc.root, "b").id;
    ui.selectNode(b);
    ui.interactions.startInlineEdit(b);
    editorOf(ui)!.value = "typed";
    view.setViewData("# R\n- synced\n- a\n- b\n", false);
    await settle();
    pressEnter(editorOf(ui)!);
    await settle();
    expect(ui.data).toBe("# R\n- synced\n- a\n- typed\n");
    expect(ui.selectedId).toBe(b);
  });

  test("text typed into a node that was removed elsewhere is shown in a notice", async () => {
    const { view, ui } = await openView("# R\n- a\n- b\n");
    ui.interactions.startInlineEdit(findByText(ui.doc.root, "b").id);
    editorOf(ui)!.value = "typed";
    view.setViewData("# R\n- a\n", false);
    pressEnter(editorOf(ui)!);
    await settle();
    expect(ui.data).toBe("# R\n- a\n");
    expect(notices.at(-1)).toContain("typed");
  });
});

describe("selection highlight", () => {
  test("survives undo", async () => {
    const { ui } = await openView("# R\n- a\n");
    ui.interactions.cb.onEditText(findByText(ui.doc.root, "a").id, "b");
    await settle();
    ui.applyUndo();
    await settle();
    expect(isHighlighted(ui, ui.selectedId!)).toBe(true);
  });

  test("survives folding and unfolding the parent", async () => {
    const { ui } = await openView("# R\n- a\n  - a1\n");
    const a = findByText(ui.doc.root, "a").id;
    const a1 = findByText(ui.doc.root, "a1").id;
    ui.selectNode(a1);
    ui.renderer.mm.toggle(a);
    await settle();
    ui.renderer.mm.toggle(a);
    await settle();
    expect(isHighlighted(ui, a1)).toBe(true);
  });
});

describe("initialExpandLevel", () => {
  const body = "# R\n- a\n  - a1\n- b\n  - b1\n- c\n  - c1\n";
  const markdown = `---\nmarkmap:\n  initialExpandLevel: 1\n---\n\n${body}`;
  const isFolded = (ui: ViewInternals, text: string) =>
    ui.renderer.mm.foldedIds.has(findByText(ui.doc.root, text).id);

  test("keeps other branches folded after an edit and after undo", async () => {
    const { ui } = await openView(markdown);
    ui.interactions.cb.onEditText(findByText(ui.doc.root, "a").id, "a!");
    await settle();
    expect(["a!", "b", "c"].map((t) => isFolded(ui, t))).toEqual([
      true,
      true,
      true,
    ]);
    ui.applyUndo();
    await settle();
    expect(["b", "c"].map((t) => isFolded(ui, t))).toEqual([true, true]);
  });

  test("opening one branch leaves the file unchanged", async () => {
    const { ui } = await openView(markdown);
    ui.renderer.mm.toggle(findByText(ui.doc.root, "a").id);
    await settle();
    expect(ui.data).toBe(markdown);
    expect(isFolded(ui, "a")).toBe(false);
  });

  test("still applies when the file also has a fold comment", async () => {
    const { ui } = await openView(
      markdown.replace("- b\n", "- b\n  <!-- markmap: fold -->\n"),
    );
    expect(["a", "b", "c"].map((t) => isFolded(ui, t))).toEqual([
      true,
      true,
      true,
    ]);
  });

  test("Unfold opens every branch", async () => {
    const { ui } = await openView(markdown);
    const button = [...ui.toolbar.el.querySelectorAll("button")].find(
      (b) => b.textContent === "Unfold",
    )!;
    button.click();
    await settle();
    expect(ui.renderer.mm.foldedIds.size).toBe(0);
  });
});

describe("relationships", () => {
  const drawn = (ui: ViewInternals) =>
    ui.contentEl.querySelectorAll("g[data-relation]");
  const fire = (target: Element, event: unknown) =>
    target.dispatchEvent(event as Event);
  const click = (target: Element) =>
    fire(target, new win.MouseEvent("click", { bubbles: true }));
  const press = (ui: ViewInternals, key: string) =>
    fire(
      ui.contentEl.querySelector(".obsmindmap-container")!,
      new win.KeyboardEvent("keydown", { key }),
    );

  test("picking a target draws an arrow, Delete removes it, undo restores it", async () => {
    const { ui } = await openView("# R\n- a\n- b ^bb\n");
    const svg = ui.contentEl.querySelector(".obsmindmap-svg")!;
    const a = findByText(ui.doc.root, "a").id;
    const b = findByText(ui.doc.root, "b ^bb").id;

    ui.interactions.startLink(a);
    ui.renderer.hitAtClient = () => ({ kind: "node", nodeId: b });
    click(svg);
    await settle();
    expect(ui.data).toBe("# R\n- [a](#^bb)\n- b ^bb\n");
    expect(drawn(ui)).toHaveLength(1);

    ui.renderer.hitAtClient = () => undefined;
    click(drawn(ui)[0]!.firstElementChild!);
    expect(drawn(ui)[0]!.classList.contains("is-selected")).toBe(true);
    press(ui, "Delete");
    await settle();
    expect(ui.data).toBe("# R\n- a\n- b ^bb\n");
    expect(drawn(ui)).toHaveLength(0);

    ui.applyUndo();
    await settle();
    expect(drawn(ui)).toHaveLength(1);
  });

  test("arrows are drawn behind the topics and move with them", async () => {
    const { ui } = await openView("# R\n- [a](#^bb)\n- b ^bb\n");
    const layer = drawn(ui)[0]!.parentElement!;
    const map = ui.contentEl.querySelector("g[data-node-id]")!.parentElement!;
    expect(layer.nextElementSibling).toBe(map);
    ui.renderer.zoomIn();
    await settle();
    expect(map.getAttribute("transform")).toContain("scale(");
    expect(layer.getAttribute("transform")).toBe(map.getAttribute("transform"));
  });

  test("Escape cancels picking", async () => {
    const markdown = "# R\n- a\n- b\n";
    const { ui } = await openView(markdown);
    ui.interactions.startLink(findByText(ui.doc.root, "a").id);
    press(ui, "Escape");
    const b = findByText(ui.doc.root, "b").id;
    ui.renderer.hitAtClient = () => ({ kind: "node", nodeId: b });
    click(ui.contentEl.querySelector(".obsmindmap-svg")!);
    await settle();
    expect(ui.data).toBe(markdown);
    expect(ui.selectedId).toBe(b);
  });

  test("an arrow is hidden while its target is folded away", async () => {
    const { ui } = await openView("# R\n- [a](#^cc)\n- b\n  - c ^cc\n");
    const b = findByText(ui.doc.root, "b").id;
    expect(drawn(ui)).toHaveLength(1);
    ui.renderer.mm.toggle(b);
    await settle();
    expect(drawn(ui)).toHaveLength(0);
    ui.renderer.mm.toggle(b);
    await settle();
    expect(drawn(ui)).toHaveLength(1);
  });

  test("folding clears the arrow selection, so Delete keeps the hidden arrow", async () => {
    const markdown = "# R\n- [a](#^cc)\n- b\n  - c ^cc\n";
    const { ui } = await openView(markdown);
    const b = findByText(ui.doc.root, "b").id;
    ui.renderer.hitAtClient = () => undefined;
    click(drawn(ui)[0]!.firstElementChild!);
    ui.renderer.hitAtClient = () => ({ kind: "toggle", nodeId: b });
    click(ui.contentEl.querySelector(".obsmindmap-svg")!);
    ui.renderer.mm.toggle(b);
    await settle();
    press(ui, "Delete");
    await settle();
    expect(ui.data).toContain("[a](#^cc)");
  });

  test("on mobile, a selected arrow shows only Remove, which removes it", async () => {
    Platform.isMobile = true;
    const { ui } = await openView("# R\n- [a](#^bb)\n- b ^bb\n").finally(
      () => (Platform.isMobile = false),
    );
    const bar = ui.contentEl.querySelector<HTMLElement>(
      ".obsmindmap-node-actions",
    )!;
    const shown = () =>
      bar.style.display === "none"
        ? []
        : [...bar.querySelectorAll("button")]
            .filter((b) => b.style.display !== "none")
            .map((b) => b.textContent);
    ui.selectNode(ui.doc.root.id);
    expect(shown()).toEqual(["+ Child", "Edit", "..."]);
    ui.selectNode(findByText(ui.doc.root, "b ^bb").id);
    expect(shown()).toEqual(["+ Child", "+ Sibling", "Edit", "..."]);

    ui.renderer.hitAtClient = () => undefined;
    click(drawn(ui)[0]!.firstElementChild!);
    expect(shown()).toEqual(["Remove"]);
    click([...bar.querySelectorAll("button")].at(-1)!);
    await settle();
    expect(ui.data).toBe("# R\n- a\n- b ^bb\n");
  });

  test("the editor shows only the name and saving keeps the arrow", async () => {
    const { ui } = await openView("# R\n- [a](#^bb)\n- b ^bb\n");
    ui.interactions.startInlineEdit(findByText(ui.doc.root, "[a](#^bb)").id);
    expect(editorOf(ui)!.value).toBe("a");
    editorOf(ui)!.value = "new";
    pressEnter(editorOf(ui)!);
    await settle();
    expect(ui.data).toBe("# R\n- [new](#^bb)\n- b ^bb\n");
  });
});

describe("dragging in a pop-out window", () => {
  test("follows the pointer in the window that shows the map", async () => {
    const { ui } = await openView("# R\n- a\n- b\n");
    const a = findByText(ui.doc.root, "a").id;
    ui.renderer.hitAtClient = () => ({ kind: "node", nodeId: a });
    otherWin.document.body.appendChild(
      otherWin.document.adoptNode(ui.contentEl as never),
    );
    const fire = (target: unknown, type: string, clientX: number) =>
      (target as EventTarget).dispatchEvent(
        new otherWin.PointerEvent(type, {
          clientX,
          isPrimary: true,
          pointerType: "mouse",
          bubbles: true,
        }) as unknown as Event,
      );
    fire(ui.contentEl.querySelector("svg"), "pointerdown", 0);
    fire(otherWin.document.body, "pointermove", 50);
    expect(ui.interactions.drag?.active).toBe(true);
    fire(otherWin.document.body, "pointerup", 50);
    expect(ui.interactions.drag).toBeNull();
  });
});
