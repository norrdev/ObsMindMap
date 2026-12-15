import {
  createNode,
  type CheckboxState,
  type FoldMode,
  type MindMapDoc,
  type MindMapNode,
} from "./types.ts";

const FOLD_ALL_COMMENT_RE =
  /^\s*<!--\s*(?:markmap:\s*foldAll|fold\s+(?:all|recursively))\s*-->\s*$/i;
const FOLD_COMMENT_RE = /^\s*<!--\s*(?:markmap:\s*)?fold\s*-->\s*$/i;
const INLINE_FOLD_ALL_RE =
  /\s*<!--\s*(?:markmap:\s*foldAll|fold\s+(?:all|recursively))\s*-->\s*$/i;
const INLINE_FOLD_RE = /\s*<!--\s*(?:markmap:\s*)?fold\s*-->\s*$/i;
const HEADING_RE = /^(#{1,6})\s+(.*)$/;
const LIST_RE = /^([ \t]*)([-*+]|\d+\.)\s+(.*)$/;
const CHECKBOX_RE = /^\[([ xX])\]\s*(.*)$/;
const FENCE_RE = /^\s*(```+|~~~+)/;

interface StackEntry {
  node: MindMapNode;
  indent: number;
}

function measureIndent(raw: string): number {
  let width = 0;
  for (const ch of raw) {
    width += ch === "\t" ? 2 : 1;
  }
  return width;
}

function extractFrontmatter(markdown: string): {
  frontmatter: string | null;
  body: string;
} {
  const normalized = markdown.replace(/\r\n/g, "\n");
  if (!normalized.startsWith("---\n") && normalized !== "---") {
    return { frontmatter: null, body: normalized };
  }
  const endIdx = normalized.indexOf("\n---", 3);
  if (endIdx === -1) {
    return { frontmatter: null, body: normalized };
  }
  const afterClose = endIdx + 4;
  if (
    afterClose < normalized.length &&
    normalized[afterClose] !== "\n" &&
    normalized[afterClose] !== "\r"
  ) {
    return { frontmatter: null, body: normalized };
  }
  const frontmatter = normalized.slice(0, afterClose);
  const rest = normalized.slice(afterClose).replace(/^\n/, "");
  return { frontmatter, body: rest };
}

function extractInlineFold(rawText: string): {
  text: string;
  foldMode: FoldMode;
} {
  if (INLINE_FOLD_ALL_RE.test(rawText)) {
    return {
      text: rawText.replace(INLINE_FOLD_ALL_RE, ""),
      foldMode: "foldAll",
    };
  }
  if (INLINE_FOLD_RE.test(rawText)) {
    return { text: rawText.replace(INLINE_FOLD_RE, ""), foldMode: "fold" };
  }
  return { text: rawText, foldMode: "none" };
}

function parseCheckboxAndFold(rawText: string): {
  text: string;
  checkbox: CheckboxState;
  foldMode: FoldMode;
} {
  const { text: strippedText, foldMode } = extractInlineFold(rawText);
  let text = strippedText;
  let checkbox: CheckboxState = "none";
  const cbMatch = text.match(CHECKBOX_RE);
  if (cbMatch) {
    checkbox = cbMatch[1]?.toLowerCase() === "x" ? "checked" : "unchecked";
    text = cbMatch[2] ?? "";
  }
  return { text, checkbox, foldMode };
}

export function parseMarkdown(
  markdown: string,
  fallbackTitle = "MindMap",
): MindMapDoc {
  const { frontmatter, body } = extractFrontmatter(markdown);
  const lines = body.split("\n");

  const virtualRoot = createNode({
    kind: "root",
    text: fallbackTitle,
  });

  const stack: StackEntry[] = [{ node: virtualRoot, indent: -1 }];
  let lastNode: MindMapNode | null = null;
  let inFence: string | null = null;

  for (const line of lines) {
    const fenceMatch = line.match(FENCE_RE);
    if (fenceMatch) {
      const marker = fenceMatch[1] ?? "```";
      if (inFence === null) {
        inFence = marker[0] ?? "`";
      } else if (marker[0] === inFence) {
        inFence = null;
      }
      if (!lastNode) {
        const node = createNode({ kind: "list", listMarker: "-", text: "" });
        virtualRoot.children.push(node);
        lastNode = node;
      }
      lastNode.extraLines.push(line);
      continue;
    }

    if (inFence !== null) {
      if (lastNode) {
        lastNode.extraLines.push(line);
      }
      continue;
    }

    if (line.trim() === "") {
      continue;
    }

    if (FOLD_ALL_COMMENT_RE.test(line)) {
      if (lastNode) {
        lastNode.foldMode = "foldAll";
      }
      continue;
    }

    if (FOLD_COMMENT_RE.test(line)) {
      if (lastNode) {
        lastNode.foldMode = "fold";
      }
      continue;
    }

    const headingMatch = line.match(HEADING_RE);
    if (headingMatch) {
      const level = headingMatch[1]!.length;
      const { text, foldMode } = extractInlineFold(headingMatch[2] ?? "");

      // Pop any list items or headings at the same or deeper level
      while (stack.length > 1) {
        const top = stack[stack.length - 1]!.node;
        if (
          top.kind === "list" ||
          (top.kind === "heading" && top.headingLevel >= level)
        ) {
          stack.pop();
        } else {
          break;
        }
      }

      const node = createNode({
        kind: "heading",
        headingLevel: level,
        text,
        foldMode,
      });
      stack[stack.length - 1]!.node.children.push(node);
      stack.push({ node, indent: -1 });
      lastNode = node;
      continue;
    }

    const listMatch = line.match(LIST_RE);
    if (listMatch) {
      const indent = measureIndent(listMatch[1] ?? "");
      const marker = listMatch[2] ?? "-";
      const { text, checkbox, foldMode } = parseCheckboxAndFold(
        listMatch[3] ?? "",
      );

      while (stack.length > 1) {
        const top = stack[stack.length - 1]!;
        if (top.node.kind === "list" && top.indent >= indent) {
          stack.pop();
        } else {
          break;
        }
      }

      const node = createNode({
        kind: "list",
        listMarker: marker,
        text,
        checkbox,
        foldMode,
      });
      stack[stack.length - 1]!.node.children.push(node);
      stack.push({ node, indent });
      lastNode = node;
      continue;
    }

    // Continuation line for the previous node, or a standalone paragraph if none
    if (lastNode) {
      lastNode.extraLines.push(line);
    } else {
      const node = createNode({
        kind: "list",
        listMarker: "-",
        text: line.trim(),
      });
      virtualRoot.children.push(node);
      lastNode = node;
    }
  }

  // If the document has a single top-level H1 heading, promote it as the real root
  if (
    virtualRoot.children.length === 1 &&
    virtualRoot.children[0]!.kind === "heading" &&
    virtualRoot.children[0]!.headingLevel === 1
  ) {
    return {
      frontmatter,
      root: virtualRoot.children[0]!,
      isVirtualRoot: false,
    };
  }

  return {
    frontmatter,
    root: virtualRoot,
    isVirtualRoot: true,
  };
}
