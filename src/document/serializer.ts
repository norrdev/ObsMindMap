import { openingFence } from "./parser.ts";
import {
  createNode,
  measureIndent,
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

/** Moves a line's indent along with its node, from the column it was read at to the new one. */
function reindent(line: string, from: number, to: number): string {
  if (from === to || line.trim() === "") return line;
  const indent = " ".repeat(measureIndent(line) - from + to);
  return line.replace(/^[ \t]*/, indent);
}

function serializeNode(node: MindMapNode, indent: number, out: string[]): void {
  if (node.kind === "root") {
    for (const child of node.children) serializeNode(child, 0, out);
    return;
  }

  const isList = node.kind === "list";
  const marker = isList
    ? node.listMarker || "-"
    : "#".repeat(Math.min(6, Math.max(1, node.headingLevel || 1)));
  const contentIndent = isList ? indent + marker.length + 1 : 0;
  const extraLines = node.extraLines.map((line, i) =>
    i < node.ownedLines
      ? reindent(line, node.contentIndent, contentIndent)
      : line,
  );
  const foldComment = formatFoldComment(node.foldMode);

  let text = formatCheckbox(node) + node.text;
  if (
    isList &&
    text === "" &&
    !foldComment &&
    node.ownedLines > 0 &&
    openingFence(extraLines[0]!)
  ) {
    text = extraLines.shift()!.trimStart();
  }

  out.push(`${" ".repeat(indent)}${marker} ${text}`);
  if (foldComment) out.push(" ".repeat(contentIndent) + foldComment);
  out.push(...extraLines);
  for (const child of node.children) serializeNode(child, contentIndent, out);
}

export function serializeMarkdown(doc: MindMapDoc): string {
  const lines: string[] = [];

  if (doc.frontmatter) {
    lines.push(doc.frontmatter);
    lines.push("");
  }

  serializeNode(doc.root, 0, lines);

  return lines.join("\n") + "\n";
}

export function serializeSubtree(node: MindMapNode): string {
  const lines: string[] = [];
  serializeNode(node, 0, lines);
  return lines.join("\n").trimEnd();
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
