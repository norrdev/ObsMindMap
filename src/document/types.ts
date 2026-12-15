export type NodeKind = "root" | "heading" | "list";
export type CheckboxState = "none" | "unchecked" | "checked";
export type FoldMode = "none" | "fold" | "foldAll";

export interface MindMapNode {
  id: string;
  kind: NodeKind;
  /** 1..6 for heading nodes, 0 otherwise */
  headingLevel: number;
  /** "-", "*", "+", or "1." for list nodes, "" otherwise */
  listMarker: string;
  /** Raw inline Markdown text (without heading hashes, list marker, or checkbox prefix) */
  text: string;
  /** Continuation lines (fenced code blocks, extra paragraphs) attached to this node */
  extraLines: string[];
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
    checkbox: partial.checkbox ?? "none",
    foldMode: partial.foldMode ?? "none",
    children: partial.children ? [...partial.children] : [],
  };
}
