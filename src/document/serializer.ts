import {
  createNode,
  type FoldMode,
  type MindMapDoc,
  type MindMapNode,
} from "./types.ts";

function formatFoldComment(foldMode: FoldMode): string | null {
  if (foldMode === "fold") return "<!-- markmap: fold -->";
  if (foldMode === "foldAll") return "<!-- markmap: foldAll -->";
  return null;
}

function formatCheckbox(node: MindMapNode): string {
  if (node.checkbox === "checked") return "[x] ";
  if (node.checkbox === "unchecked") return "[ ] ";
  return "";
}

function serializeNode(
  node: MindMapNode,
  listDepth: number,
  out: string[],
): void {
  if (node.kind === "heading") {
    const level = Math.min(6, Math.max(1, node.headingLevel || 1));
    out.push(`${"#".repeat(level)} ${node.text}`);
    const foldComment = formatFoldComment(node.foldMode);
    if (foldComment) {
      out.push(foldComment);
    }
    for (const extra of node.extraLines) {
      out.push(extra);
    }
    for (const child of node.children) {
      serializeNode(child, 0, out);
    }
    return;
  }

  if (node.kind === "list") {
    const indent = "  ".repeat(listDepth);
    const marker = node.listMarker || "-";
    out.push(`${indent}${marker} ${formatCheckbox(node)}${node.text}`);
    const foldComment = formatFoldComment(node.foldMode);
    if (foldComment) {
      out.push(`${indent}  ${foldComment}`);
    }
    for (const extra of node.extraLines) {
      out.push(extra);
    }
    for (const child of node.children) {
      serializeNode(child, listDepth + 1, out);
    }
    return;
  }

  // Virtual root: emit children directly
  for (const child of node.children) {
    serializeNode(child, 0, out);
  }
}

export function serializeMarkdown(doc: MindMapDoc): string {
  const lines: string[] = [];

  if (doc.frontmatter) {
    lines.push(doc.frontmatter);
    lines.push("");
  }

  if (doc.isVirtualRoot) {
    for (const child of doc.root.children) {
      serializeNode(child, 0, lines);
    }
  } else {
    serializeNode(doc.root, 0, lines);
  }

  return lines.join("\n") + "\n";
}

export function serializeSubtree(node: MindMapNode): string {
  const lines: string[] = [];
  serializeNode(node, 0, lines);
  return lines.join("\n");
}

export function createNewMindMapMarkdown(title: string): string {
  const doc: MindMapDoc = {
    frontmatter: "---\nmarkmap:\n  colorFreezeLevel: 2\n---",
    isVirtualRoot: false,
    root: createNode({
      kind: "heading",
      headingLevel: 1,
      text: title,
      children: [
        createNode({
          kind: "list",
          listMarker: "-",
          text: "Idea 1",
        }),
      ],
    }),
  };
  return serializeMarkdown(doc);
}
