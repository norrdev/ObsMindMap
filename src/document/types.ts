export type NodeKind = "root" | "heading" | "list";
export type CheckboxState = "none" | "unchecked" | "checked";
/** "level" is folded by the `initialExpandLevel` option: shown folded, never written to the file */
export type FoldMode = "none" | "fold" | "foldAll" | "level";

export interface MindMapNode {
  id: string;
  kind: NodeKind;
  /** 1..6 for heading nodes, 0 otherwise */
  headingLevel: number;
  /** "-", "*", "+", or "1." for list nodes, "" otherwise */
  listMarker: string;
  /** Raw inline Markdown text (without heading hashes, list marker, or checkbox prefix) */
  text: string;
  /** Lines after this node (code blocks, paragraphs, blank lines), exactly as read */
  extraLines: string[];
  /** How many of extraLines, from the start, are indented into this node and move with it */
  ownedLines: number;
  /** Column where this node's content started in the file extraLines came from */
  contentIndent: number;
  checkbox: CheckboxState;
  foldMode: FoldMode;
  children: MindMapNode[];
}

export interface MindMapDoc {
  /** Verbatim YAML frontmatter including leading and trailing --- lines, or null */
  frontmatter: string | null;
  root: MindMapNode;
  isVirtualRoot: boolean;
}

/** Column reached after leading whitespace, with Markdown's tab stops of 4. */
export function measureIndent(line: string): number {
  let width = 0;
  for (const ch of line) {
    if (ch === "\t") width += 4 - (width % 4);
    else if (ch === " ") width++;
    else break;
  }
  return width;
}

let nextId = 1;

export function createNodeId(): string {
  return `mm-${nextId++}`;
}

export function createNode(
  partial: Partial<MindMapNode> & Pick<MindMapNode, "kind" | "text">,
): MindMapNode {
  return {
    id: partial.id ?? createNodeId(),
    kind: partial.kind,
    headingLevel: partial.headingLevel ?? 0,
    listMarker: partial.listMarker ?? (partial.kind === "list" ? "-" : ""),
    text: partial.text,
    extraLines: partial.extraLines ? [...partial.extraLines] : [],
    ownedLines: partial.ownedLines ?? 0,
    contentIndent: partial.contentIndent ?? 0,
    checkbox: partial.checkbox ?? "none",
    foldMode: partial.foldMode ?? "none",
    children: partial.children ? [...partial.children] : [],
  };
}
