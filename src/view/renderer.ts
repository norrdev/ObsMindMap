import {
  unionRects,
  type ContentPlugin,
  type Inline,
  type MarkmapNode as V1MarkmapNode,
  type Primitive,
  type Rect,
} from "@markmap/core";
import { defaultContentPlugins } from "@markmap/render";
import {
  Markmap,
  resolveViewOptions,
  SvgDomBackend,
  type HitTarget,
  type ViewOptions,
} from "@markmap/view";
import { parseYaml } from "obsidian";
import {
  collectAnchors,
  listRelations,
  topicLabel,
  type Relation,
} from "../document/relations.ts";
import type { MindMapDoc, MindMapNode } from "../document/types.ts";
import { relationCurve } from "./relation-curve.ts";

export type MarkmapThemeName = "classic" | "cards" | "minimal";
export type MarkmapLayoutName = "tree" | "two-sided" | "org-chart";
export type MarkmapColorScheme = "auto" | "light" | "dark";

export const WIKILINK_PREFIX = "#obsmindmap-wikilink:";

const VALID_THEMES = new Set<MarkmapThemeName>(["classic", "cards", "minimal"]);
const VALID_LAYOUTS = new Set<MarkmapLayoutName>([
  "tree",
  "two-sided",
  "org-chart",
]);
const VALID_SCHEMES = new Set<MarkmapColorScheme>(["auto", "light", "dark"]);

/** Reads the `markmap:` mapping from a note's YAML frontmatter. */
export function parseMarkmapFrontmatter(
  frontmatter: string | null,
): Record<string, unknown> {
  if (!frontmatter) return {};
  try {
    const markmap = parseYaml(
      frontmatter.replace(/^---\n|\n---$/g, ""),
    )?.markmap;
    return typeof markmap === "object" && !Array.isArray(markmap)
      ? (markmap ?? {})
      : {};
  } catch {
    // Invalid YAML: draw the map with default options
    return {};
  }
}

/**
 * Parses inline Markdown (code spans, [[WikiLink]], [label](url), bold, italic, strikethrough)
 * into mdast PhrasingContent nodes for @markmap/view v1.
 */
export function parseInlineMarkdown(text: string): Inline[] {
  const nodes: Inline[] = [];
  const tokenRe =
    /`([^`]+)`|\[\[([^\]|]+?)(?:\|([^\]]+?))?\]\]|\[([^\]]+)\]\(([^)\s]+)\)|\*\*([^*]+)\*\*|(?<!\w)__([^_]+)__(?!\w)|~~([^~]+)~~|\*([^*]+)\*|(?<!\w)_([^_]+)_(?!\w)/g;

  let lastIdx = 0;
  for (const match of text.matchAll(tokenRe)) {
    const idx = match.index ?? 0;
    if (idx > lastIdx) {
      nodes.push({ type: "text", value: text.slice(lastIdx, idx) });
    }

    if (match[1] !== undefined) {
      nodes.push({ type: "inlineCode", value: match[1] });
    } else if (match[2] !== undefined) {
      const target = match[2].trim();
      const label = (match[3] ?? match[2]).trim();
      nodes.push({
        type: "link",
        url: `${WIKILINK_PREFIX}${encodeURIComponent(target)}`,
        children: [{ type: "text", value: label }],
      });
    } else if (match[4] !== undefined && match[5] !== undefined) {
      nodes.push({
        type: "link",
        url: match[5],
        children: parseInlineMarkdown(match[4]),
      });
    } else if (match[6] !== undefined || match[7] !== undefined) {
      nodes.push({
        type: "strong",
        children: parseInlineMarkdown(match[6] ?? match[7]!),
      });
    } else if (match[8] !== undefined) {
      nodes.push({
        type: "delete",
        children: parseInlineMarkdown(match[8]),
      });
    } else if (match[9] !== undefined || match[10] !== undefined) {
      nodes.push({
        type: "emphasis",
        children: parseInlineMarkdown(match[9] ?? match[10]!),
      });
    }

    lastIdx = idx + match[0].length;
  }

  if (lastIdx < text.length) {
    nodes.push({ type: "text", value: text.slice(lastIdx) });
  }

  if (nodes.length === 0) {
    nodes.push({ type: "text", value: "" });
  }

  return nodes;
}

function buildContentPlugins(): ContentPlugin[] {
  return defaultContentPlugins.map((plugin) => {
    const cbAtom = plugin.atoms?.checkbox;
    if (!cbAtom) return plugin;
    return {
      ...plugin,
      atoms: {
        ...plugin.atoms,
        checkbox: {
          measure: cbAtom.measure,
          render(inline, box, style, ctx) {
            const primitives = cbAtom.render(inline, box, style, ctx);
            return [
              ...primitives,
              {
                kind: "hit" as const,
                action: "checkbox",
                rect: box,
              },
            ];
          },
        },
      },
    };
  });
}

const CONTENT_PLUGINS = buildContentPlugins();

export interface CompiledMarkmap {
  root: V1MarkmapNode;
  options: ViewOptions;
  themeName: MarkmapThemeName;
  layoutName: MarkmapLayoutName;
  colorScheme: MarkmapColorScheme;
  foldedIds: string[];
}

export function compileDocToMarkmap(
  doc: MindMapDoc,
  isDarkMode = false,
): CompiledMarkmap {
  const rawFm = parseMarkmapFrontmatter(doc.frontmatter);

  // Map legacy v0.18 frontmatter keys to v1 equivalents when not explicitly set
  const normalizedInput: Record<string, unknown> = { ...rawFm };
  if (
    normalizedInput.foldLevel === undefined &&
    normalizedInput.initialExpandLevel !== undefined
  ) {
    normalizedInput.foldLevel = normalizedInput.initialExpandLevel;
  }
  if (
    normalizedInput.wrapWidth === undefined &&
    normalizedInput.maxWidth !== undefined
  ) {
    normalizedInput.wrapWidth = normalizedInput.maxWidth;
  }
  if (
    normalizedInput.levelGap === undefined &&
    normalizedInput.spacingHorizontal !== undefined
  ) {
    normalizedInput.levelGap = normalizedInput.spacingHorizontal;
  }
  if (
    normalizedInput.siblingGap === undefined &&
    normalizedInput.spacingVertical !== undefined
  ) {
    normalizedInput.siblingGap = normalizedInput.spacingVertical;
  }

  const themeName: MarkmapThemeName = VALID_THEMES.has(
    normalizedInput.theme as MarkmapThemeName,
  )
    ? (normalizedInput.theme as MarkmapThemeName)
    : "classic";
  const layoutName: MarkmapLayoutName = VALID_LAYOUTS.has(
    normalizedInput.layout as MarkmapLayoutName,
  )
    ? (normalizedInput.layout as MarkmapLayoutName)
    : "tree";
  const colorScheme: MarkmapColorScheme = VALID_SCHEMES.has(
    normalizedInput.colorScheme as MarkmapColorScheme,
  )
    ? (normalizedInput.colorScheme as MarkmapColorScheme)
    : "auto";

  // Resolve `auto` against Obsidian's active theme so the map matches Obsidian light/dark mode
  const effectiveColorScheme: "light" | "dark" =
    colorScheme === "auto" ? (isDarkMode ? "dark" : "light") : colorScheme;

  const { options } = resolveViewOptions(
    {
      duration: 200,
      plugins: CONTENT_PLUGINS,
      colorScheme: effectiveColorScheme,
    },
    {
      ...normalizedInput,
      theme: themeName,
      layout: layoutName,
      colorScheme: effectiveColorScheme,
    },
  );

  const foldedIds: string[] = [];
  const anchors = collectAnchors(doc.root);

  const convert = (
    node: MindMapNode,
    ancestorFoldAll: boolean,
  ): V1MarkmapNode => {
    const data: Record<string, unknown> = {};
    if (node.checkbox === "checked") data.checked = true;
    else if (node.checkbox === "unchecked") data.checked = false;

    const isFoldAll = node.foldMode === "foldAll";
    const isFold = node.foldMode === "fold" || node.foldMode === "level";
    if (isFold) data.fold = true;
    if (isFoldAll) data.foldAll = true;

    if (node.children.length > 0 && (isFold || isFoldAll || ancestorFoldAll)) {
      foldedIds.push(node.id);
    }

    const extraText = node.extraLines.join("\n").trim();
    const notes =
      extraText !== ""
        ? [
            {
              block: {
                type: "paragraph" as const,
                children: [{ type: "text" as const, value: extraText }],
              },
              after: 0,
            },
          ]
        : [];

    return {
      id: node.id,
      type: node.kind === "heading" ? "heading" : "listItem",
      // A code block opened on the bullet line has no text of its own
      content: parseInlineMarkdown(
        topicLabel(node, anchors) || extraText.split("\n")[0] || node.text,
      ),
      notes,
      data,
      children: node.children.map((child) =>
        convert(child, ancestorFoldAll || isFoldAll),
      ),
    };
  };

  return {
    root: convert(doc.root, false),
    options,
    themeName,
    layoutName,
    colorScheme,
    foldedIds,
  };
}

const SVG_NS = "http://www.w3.org/2000/svg";

/** Markmap's SVG drawing with a layer for arrows behind it, redrawn on every frame. */
class RelationBackend extends SvgDomBackend {
  readonly layer: SVGGElement;
  onDraw: () => void = () => {};

  constructor(svg: SVGSVGElement) {
    super(svg);
    this.layer = document.createElementNS(SVG_NS, "g");
    this.layer.classList.add("obsmindmap-relations");
    // Beside the root, not in it: Markmap reorders the root's children on every draw
    this.root.before(this.layer);
  }

  override setTransform(transform: Parameters<SvgDomBackend["setTransform"]>[0]): void {
    super.setTransform(transform);
    this.layer.setAttribute("transform", this.root.getAttribute("transform")!);
  }

  override draw(primitives: Primitive[]): void {
    super.draw(primitives);
    this.onDraw();
  }

  override destroy(): void {
    super.destroy();
    this.layer.remove();
  }
}

export interface RendererCallbacks {
  onWikiLinkClick: (target: string, newTab: boolean) => void;
  onCheckboxClick: (nodeId: string) => void;
  onFoldChange: (foldedIds: ReadonlySet<string>) => void;
}

export class MarkmapRenderer {
  private mm: Markmap;
  private svgEl: SVGSVGElement;
  private backend: RelationBackend;
  private relations: Relation[] = [];
  private selectedRelation: Relation | null = null;
  private previewEl: SVGLineElement | null = null;
  private hasFitted = false;
  private suppressFoldEvent = false;
  private currentLayout: MarkmapLayoutName = "tree";
  private callbacks: RendererCallbacks;
  private clickHandler: (e: MouseEvent) => void;
  private unsubFold: () => void;
  private selectionStyle = document.createElementNS(
    "http://www.w3.org/2000/svg",
    "style",
  );

  constructor(svgEl: SVGSVGElement, callbacks: RendererCallbacks) {
    this.svgEl = svgEl;
    svgEl.appendChild(this.selectionStyle);
    this.callbacks = callbacks;
    this.backend = new RelationBackend(svgEl);
    this.mm = new Markmap(this.backend, {
      duration: 200,
      plugins: CONTENT_PLUGINS,
    });
    this.backend.onDraw = () => this.drawRelations();
    // Arcs reach outside the tree, so "Fit" has to know about them
    this.mm.on("render", (result) => {
      const peaks: Rect[] = [];
      for (const { sourceId, targetId } of this.relations) {
        const from = result.layout.byId.get(sourceId)?.rect;
        const to = result.layout.byId.get(targetId)?.rect;
        if (!from || !to) continue;
        const { peak } = relationCurve(from, to, result.layout.bounds);
        peaks.push({ x: peak.x - 8, y: peak.y - 8, width: 16, height: 16 });
      }
      result.bounds = unionRects([result.bounds, ...peaks]);
    });

    this.unsubFold = this.mm.on("fold", (foldedIds) => {
      if (!this.suppressFoldEvent) {
        this.callbacks.onFoldChange(foldedIds);
      }
    });

    // Capture-phase click handler intercepts checkboxes and [[WikiLink]] targets before Markmap/browser defaults
    this.clickHandler = (e: MouseEvent) => {
      const hit = this.hitAtClient(e.clientX, e.clientY);
      if (!hit) return;

      if (hit.kind === "action" && hit.action === "checkbox") {
        e.preventDefault();
        e.stopPropagation();
        this.callbacks.onCheckboxClick(hit.nodeId);
        return;
      }

      if (hit.kind === "link" && hit.href.startsWith(WIKILINK_PREFIX)) {
        e.preventDefault();
        e.stopPropagation();
        const target = decodeURIComponent(
          hit.href.slice(WIKILINK_PREFIX.length),
        );
        this.callbacks.onWikiLinkClick(target, e.metaKey || e.ctrlKey);
      }
    };
    this.svgEl.addEventListener("click", this.clickHandler, true);
  }

  async render(doc: MindMapDoc, fitView = false): Promise<CompiledMarkmap> {
    const isDark =
      typeof document !== "undefined" &&
      document.body.classList.contains("theme-dark");
    const compiled = compileDocToMarkmap(doc, isDark);
    this.currentLayout = compiled.layoutName;

    this.relations = listRelations(doc);
    this.suppressFoldEvent = true;
    try {
      this.mm.setTree(compiled.root, compiled.options);
      this.mm.setFoldedIds(compiled.foldedIds, { animate: false });
      // Draw now, not on the next frame: callers look up new nodes right after this
      this.mm.render({ animate: false });
    } finally {
      this.suppressFoldEvent = false;
    }

    if (fitView || !this.hasFitted) {
      this.hasFitted = true;
      this.mm.fit();
    }

    return compiled;
  }

  getLayoutName(): MarkmapLayoutName {
    return this.currentLayout;
  }

  hitAtClient(clientX: number, clientY: number): HitTarget | undefined {
    return this.mm.hitAt(...this.mm.layoutPoint(clientX, clientY));
  }

  getNodeScreenRect(nodeId: string): Rect | undefined {
    return this.mm.screenRect(nodeId);
  }

  setSelectedNode(nodeId: string | null): void {
    // A rule instead of a class, because Markmap replaces node elements when it redraws
    this.selectionStyle.textContent = nodeId
      ? `.obsmindmap-svg g[data-node-id="${nodeId}"] { filter: var(--obsmindmap-selection); }`
      : "";
  }

  /** Where a node is drawn right now, in the drawing's own coordinates. */
  private getNodeLayoutRect(nodeId: string): Rect | undefined {
    // A node on its way out of a folded branch no longer counts as shown
    const rect = this.mm.result?.layout.byId.has(nodeId)
      ? this.mm.screenRect(nodeId)
      : undefined;
    if (!rect) return undefined;
    const [x, y] = this.mm.layoutPoint(rect.x, rect.y);
    const { k } = this.mm.transform;
    return { x, y, width: rect.width / k, height: rect.height / k };
  }

  private drawRelations(): void {
    const map = this.mm.result?.layout.bounds;
    if (!map) return;
    const groups: SVGGElement[] = [];
    this.relations.forEach((relation, index) => {
      const from = this.getNodeLayoutRect(relation.sourceId);
      const to = this.getNodeLayoutRect(relation.targetId);
      if (!from || !to) return;
      const { path, head } = relationCurve(from, to, map);

      const group = document.createElementNS(SVG_NS, "g");
      group.dataset.relation = String(index);
      group.classList.add("obsmindmap-relation");
      const { sourceId, targetId } = this.selectedRelation ?? {};
      group.classList.toggle(
        "is-selected",
        relation.sourceId === sourceId && relation.targetId === targetId,
      );
      for (const name of ["hit", "line"]) {
        const el = document.createElementNS(SVG_NS, "path");
        el.setAttribute("class", `obsmindmap-relation-${name}`);
        el.setAttribute("d", path);
        group.appendChild(el);
      }
      const headEl = document.createElementNS(SVG_NS, "polygon");
      headEl.setAttribute("class", "obsmindmap-relation-head");
      headEl.setAttribute("points", head);
      group.appendChild(headEl);
      groups.push(group);
    });
    this.backend.layer.replaceChildren(...groups);
  }

  getRelationFromTarget(target: EventTarget | null): Relation | null {
    const group = (target as Element | null)?.closest?.<SVGGElement>(
      "g[data-relation]",
    );
    return group ? (this.relations[Number(group.dataset.relation)] ?? null) : null;
  }

  setSelectedRelation(relation: Relation | null): void {
    if (this.selectedRelation === relation) return;
    this.selectedRelation = relation;
    this.drawRelations();
  }

  /** Dashed line from a topic to the pointer while the user picks an arrow's target. */
  showRelationPreview(
    sourceId: string,
    clientX: number,
    clientY: number,
  ): void {
    const rect = this.mm.screenRect(sourceId);
    if (!rect) return;
    if (!this.previewEl) {
      this.previewEl = document.createElementNS(SVG_NS, "line");
      this.previewEl.classList.add("obsmindmap-relation-preview");
      this.svgEl.appendChild(this.previewEl);
    }
    const box = this.svgEl.getBoundingClientRect();
    const ends = {
      x1: rect.x + rect.width / 2 - box.x,
      y1: rect.y + rect.height / 2 - box.y,
      x2: clientX - box.x,
      y2: clientY - box.y,
    };
    for (const [name, value] of Object.entries(ends)) {
      this.previewEl.setAttribute(name, String(value));
    }
  }

  hideRelationPreview(): void {
    this.previewEl?.remove();
    this.previewEl = null;
  }

  getNodeElement(nodeId: string): SVGGElement | null {
    return this.svgEl.querySelector<SVGGElement>(
      `g[data-node-id="${CSS.escape(nodeId)}"]`,
    );
  }

  /** Updates checkbox state in Markmap's in-memory tree without triggering a full re-layout animation */
  syncCheckboxState(nodeId: string, checked: boolean): void {
    const root = this.mm.tree;
    if (!root) return;
    const walk = (node: V1MarkmapNode): boolean => {
      if (node.id === nodeId) {
        node.data.checked = checked;
        return true;
      }
      return node.children.some(walk);
    };
    if (walk(root)) {
      this.mm.render({ animate: false });
    }
  }

  fit(): void {
    this.mm.fit();
  }

  zoomIn(): void {
    this.mm.zoomIn();
  }

  zoomOut(): void {
    this.mm.zoomOut();
  }

  destroy(): void {
    this.unsubFold();
    this.hideRelationPreview();
    this.svgEl.removeEventListener("click", this.clickHandler, true);
    this.mm.destroy();
    this.selectionStyle.remove();
  }
}
