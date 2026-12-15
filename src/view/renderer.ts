import type {
  ContentPlugin,
  Inline,
  MarkmapNode as V1MarkmapNode,
  Rect,
} from "@markmap/core";
import { defaultContentPlugins } from "@markmap/render";
import {
  Markmap,
  resolveViewOptions,
  type HitTarget,
  type ViewOptions,
} from "@markmap/view";
import { splitYamlFlowEntries } from "../document/ops.ts";
import type { MindMapDoc, MindMapNode } from "../document/types.ts";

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

function parseYamlScalar(raw: string): unknown {
  const s = raw.trim();
  if (s === "true") return true;
  if (s === "false") return false;
  if (s === "null" || s === "~") return null;
  if (/^-?\d+(\.\d+)?$/.test(s)) return Number(s);
  if (
    (s.startsWith('"') && s.endsWith('"')) ||
    (s.startsWith("'") && s.endsWith("'"))
  ) {
    return s.slice(1, -1);
  }
  if (s.startsWith("[") && s.endsWith("]")) {
    const inner = s.slice(1, -1).trim();
    if (!inner) return [];
    return splitYamlFlowEntries(inner).map((item) => parseYamlScalar(item));
  }
  return s;
}

/**
 * Extracts the `markmap:` mapping from YAML frontmatter without needing a full YAML library.
 */
export function parseMarkmapFrontmatter(
  frontmatter: string | null,
): Record<string, unknown> {
  if (!frontmatter) return {};
  const lines = frontmatter.split("\n");
  if (lines.length < 2) return {};
  const closeIdx = lines.length - 1;
  const markmapIdx = lines.findIndex(
    (line, idx) => idx > 0 && idx < closeIdx && /^markmap\s*:/.test(line),
  );
  if (markmapIdx === -1) return {};

  const out: Record<string, unknown> = {};
  const afterColon = lines[markmapIdx]!.replace(/^markmap\s*:/, "").trim();

  if (afterColon.startsWith("{") && afterColon.endsWith("}")) {
    const inner = afterColon.slice(1, -1).trim();
    if (inner) {
      for (const part of splitYamlFlowEntries(inner)) {
        const sep = part.indexOf(":");
        if (sep === -1) continue;
        const k = part.slice(0, sep).trim();
        const v = part.slice(sep + 1).trim();
        if (k) out[k] = parseYamlScalar(v);
      }
    }
    return out;
  }

  if (afterColon.length > 0) {
    return out;
  }

  let i = markmapIdx + 1;
  let currentListKey: string | null = null;
  while (i < closeIdx) {
    const line = lines[i]!;
    i++;
    if (line.trim() === "" || line.trim().startsWith("#")) continue;
    if (!/^\s+/.test(line)) break;

    const listItem = line.match(/^\s+-\s+(.*)$/);
    if (listItem && currentListKey) {
      const arr = Array.isArray(out[currentListKey])
        ? (out[currentListKey] as unknown[])
        : [];
      arr.push(parseYamlScalar(listItem[1]!));
      out[currentListKey] = arr;
      continue;
    }

    const kv = line.match(/^\s+([A-Za-z0-9_-]+)\s*:\s*(.*)$/);
    if (!kv) continue;
    const key = kv[1]!;
    const rawVal = kv[2]!.trim();
    if (rawVal === "") {
      currentListKey = key;
      out[key] = [];
    } else {
      currentListKey = null;
      out[key] = parseYamlScalar(rawVal);
    }
  }

  return out;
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

  const convert = (
    node: MindMapNode,
    ancestorFoldAll: boolean,
  ): V1MarkmapNode => {
    const data: Record<string, unknown> = {};
    if (node.checkbox === "checked") data.checked = true;
    else if (node.checkbox === "unchecked") data.checked = false;

    const isFoldAll = node.foldMode === "foldAll";
    const isFold = node.foldMode === "fold";
    if (isFold) data.fold = true;
    if (isFoldAll) data.foldAll = true;

    if (node.children.length > 0 && (isFold || isFoldAll || ancestorFoldAll)) {
      foldedIds.push(node.id);
    }

    const notes =
      node.extraLines.length > 0
        ? [
            {
              block: {
                type: "paragraph" as const,
                children: [
                  { type: "text" as const, value: node.extraLines.join("\n") },
                ],
              },
              after: 0,
            },
          ]
        : [];

    return {
      id: node.id,
      type: node.kind === "heading" ? "heading" : "listItem",
      content: parseInlineMarkdown(node.text),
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

export interface RendererCallbacks {
  onWikiLinkClick: (target: string, newTab: boolean) => void;
  onCheckboxClick: (nodeId: string) => void;
  onFoldChange: (foldedIds: ReadonlySet<string>) => void;
}

export class MarkmapRenderer {
  private mm: Markmap;
  private svgEl: SVGSVGElement;
  private hasFitted = false;
  private suppressFoldEvent = false;
  private currentTheme: MarkmapThemeName = "classic";
  private currentLayout: MarkmapLayoutName = "tree";
  private callbacks: RendererCallbacks;
  private clickHandler: (e: MouseEvent) => void;
  private unsubFold: () => void;

  constructor(svgEl: SVGSVGElement, callbacks: RendererCallbacks) {
    this.svgEl = svgEl;
    this.callbacks = callbacks;
    this.mm = new Markmap(svgEl, {
      duration: 200,
      plugins: CONTENT_PLUGINS,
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
    this.currentTheme = compiled.themeName;
    this.currentLayout = compiled.layoutName;

    this.suppressFoldEvent = true;
    try {
      this.mm.setTree(compiled.root, compiled.options);
      const keepInitialExpandLevel =
        compiled.options.foldLevel != null &&
        compiled.foldedIds.length === 0 &&
        (fitView || !this.hasFitted);
      if (!keepInitialExpandLevel) {
        this.mm.setFoldedIds(compiled.foldedIds, { animate: false });
      }
    } finally {
      this.suppressFoldEvent = false;
    }

    if (fitView || !this.hasFitted) {
      this.hasFitted = true;
      this.mm.fit();
    }

    return compiled;
  }

  getThemeName(): MarkmapThemeName {
    return this.currentTheme;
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
    const nodes = this.svgEl.querySelectorAll<SVGGElement>("g[data-node-id]");
    nodes.forEach((g) => {
      g.classList.toggle(
        "is-selected",
        nodeId !== null && g.dataset.nodeId === nodeId,
      );
    });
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
    this.svgEl.removeEventListener("click", this.clickHandler, true);
    this.mm.destroy();
  }
}
