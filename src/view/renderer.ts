import type { INode, IPureNode } from "markmap-common";
import { Transformer } from "markmap-lib";
import {
  deriveOptions,
  Markmap,
  type IMarkmapJSONOptions,
  type IMarkmapOptions,
} from "markmap-view";
import type { MindMapDoc, MindMapNode } from "../document/types.ts";

const sharedTransformer = new Transformer();

function escapeHtml(str: string): string {
  return str
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function unescapeHtml(str: string): string {
  return str
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&gt;/g, ">")
    .replace(/&lt;/g, "<")
    .replace(/&amp;/g, "&");
}

/**
 * Replaces Obsidian [[Target]] and [[Target|Alias]] links outside <code>/<pre> tags.
 */
export function renderWikiLinks(html: string): string {
  // Split out <pre>...</pre> and <code>...</code> blocks so code spans remain untouched
  const parts = html.split(/(<pre[\s\S]*?<\/pre>|<code[\s\S]*?<\/code>)/gi);
  return parts
    .map((part, idx) => {
      if (idx % 2 === 1) return part;
      return part.replace(
        /\[\[([^\]|]+?)(?:\|([^\]]+?))?\]\]/g,
        (_, rawTarget: string, rawAlias?: string) => {
          // markdown-it already HTML-escaped text before this pass; decode once to avoid double-escaping
          const target = unescapeHtml(rawTarget).trim();
          const label = unescapeHtml(rawAlias ?? rawTarget).trim();
          return `<a class="internal-link" data-href="${escapeHtml(target)}">${escapeHtml(label)}</a>`;
        },
      );
    })
    .join("");
}

export function renderNodeHtml(node: MindMapNode): string {
  const inlineHtml = renderWikiLinks(
    sharedTransformer.md.renderInline(node.text),
  );
  const checkboxHtml =
    node.checkbox === "none"
      ? ""
      : `<input type="checkbox" data-mm-checkbox="1" data-node-id="${escapeHtml(node.id)}"${
          node.checkbox === "checked" ? " checked" : ""
        } />`;

  let html = `${checkboxHtml}${inlineHtml}`;

  if (node.extraLines.length > 0) {
    const extraHtml = renderWikiLinks(
      sharedTransformer.md.render(node.extraLines.join("\n")),
    );
    html += `<div class="obsmindmap-node-extra">${extraHtml}</div>`;
  }

  return html;
}

export function compileDocToMarkmap(doc: MindMapDoc): {
  root: IPureNode;
  options: Partial<IMarkmapOptions>;
} {
  let options: Partial<IMarkmapOptions> = {};
  if (doc.frontmatter) {
    try {
      const transformed = sharedTransformer.transform(
        `${doc.frontmatter}\n\n# _\n`,
      );
      const fm = transformed.frontmatter as
        { markmap?: Partial<IMarkmapJSONOptions> } | undefined;
      if (fm?.markmap && typeof fm.markmap === "object") {
        options = deriveOptions(fm.markmap);
      }
    } catch {
      // Ignore malformed frontmatter options and fall back to defaults
    }
  }

  const convert = (node: MindMapNode): IPureNode => ({
    content: renderNodeHtml(node),
    payload: {
      nodeId: node.id,
      fold: node.folded ? 1 : 0,
    },
    children: node.children.map(convert),
  });

  return {
    root: convert(doc.root),
    options,
  };
}

export interface RendererCallbacks {
  onWikiLinkClick: (target: string, newTab: boolean) => void;
}

export class MarkmapRenderer {
  private mm: Markmap;
  private svgEl: SVGSVGElement;
  private hasFitted = false;
  private callbacks: RendererCallbacks;
  private clickHandler: (e: MouseEvent) => void;

  constructor(svgEl: SVGSVGElement, callbacks: RendererCallbacks) {
    this.svgEl = svgEl;
    this.callbacks = callbacks;
    this.mm = Markmap.create(svgEl, {
      autoFit: false,
      duration: 200,
    });

    // Re-stamp data-node-id after any internal Markmap render (e.g. clicking a fold circle)
    const origRenderData = this.mm.renderData.bind(this.mm);
    this.mm.renderData = async (...args) => {
      await origRenderData(...args);
      this.stampNodeIds();
    };

    this.clickHandler = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null;
      const link = target?.closest?.("a.internal-link") as HTMLElement | null;
      if (!link) return;
      const href = link.dataset.href;
      if (!href) return;
      e.preventDefault();
      e.stopPropagation();
      this.callbacks.onWikiLinkClick(href, e.metaKey || e.ctrlKey);
    };
    this.svgEl.addEventListener("click", this.clickHandler);
  }

  async render(doc: MindMapDoc, fitView = false): Promise<void> {
    const { root, options } = compileDocToMarkmap(doc);
    await this.mm.setData(root, {
      ...options,
      autoFit: false,
    });
    this.stampNodeIds();
    if (fitView || !this.hasFitted) {
      this.hasFitted = true;
      await this.mm.fit();
    }
  }

  stampNodeIds(): void {
    this.mm.svg.selectAll<SVGGElement, INode>("g.markmap-node").each(function (
      this: SVGGElement,
      d: INode,
    ) {
      const nodeId = d?.payload?.nodeId;
      if (typeof nodeId === "string") {
        this.dataset.nodeId = nodeId;
      }
    });
  }

  setSelectedNode(nodeId: string | null): void {
    const nodes = this.svgEl.querySelectorAll<SVGGElement>("g.markmap-node");
    nodes.forEach((g) => {
      g.classList.toggle(
        "is-selected",
        nodeId !== null && g.dataset.nodeId === nodeId,
      );
    });
  }

  getNodeElement(nodeId: string): SVGGElement | null {
    return this.svgEl.querySelector<SVGGElement>(
      `g.markmap-node[data-node-id="${CSS.escape(nodeId)}"]`,
    );
  }

  /** Updates checkbox state in Markmap's in-memory tree without triggering a full re-render/jump */
  syncCheckboxState(nodeId: string, checked: boolean): void {
    const root = this.mm.state.data;
    if (!root) return;
    const walk = (node: INode): boolean => {
      if (node.payload?.nodeId === nodeId) {
        node.content = node.content.replace(
          /^<input type="checkbox"[^>]*>/,
          (tag) => {
            const cleaned = tag.replace(/\s+checked(?=\s*\/?>)/, "");
            return checked
              ? cleaned.replace(/\s*\/?>$/, " checked />")
              : cleaned;
          },
        );
        return true;
      }
      return node.children.some(walk);
    };
    walk(root);
  }

  async fit(): Promise<void> {
    await this.mm.fit();
  }

  async zoomIn(): Promise<void> {
    await this.mm.rescale(1.25);
  }

  async zoomOut(): Promise<void> {
    await this.mm.rescale(0.8);
  }

  async foldAll(): Promise<void> {
    const root = this.mm.state.data;
    if (!root) return;
    const walk = (node: INode, depth: number) => {
      if (depth >= 1 && node.children.length > 0) {
        node.payload = { ...node.payload, fold: 1 };
      }
      for (const child of node.children) walk(child, depth + 1);
    };
    walk(root, 0);
    await this.mm.renderData();
    this.stampNodeIds();
  }

  async unfoldAll(): Promise<void> {
    const root = this.mm.state.data;
    if (!root) return;
    const walk = (node: INode) => {
      if (node.payload?.fold) {
        node.payload = { ...node.payload, fold: 0 };
      }
      for (const child of node.children) walk(child);
    };
    walk(root);
    await this.mm.renderData();
    this.stampNodeIds();
  }

  destroy(): void {
    this.svgEl.removeEventListener("click", this.clickHandler);
    this.mm.destroy();
  }
}
