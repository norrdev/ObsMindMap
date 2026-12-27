import { parseMarkdown } from "./parser.ts";
import {
  collectAnchors,
  createAnchor,
  getAnchor,
  joinTopicText,
  listRelations,
  relationsFrom,
  relink,
  removeAnchor,
  splitTopicText,
  unlink,
} from "./relations.ts";
import { serializeSubtree } from "./serializer.ts";
import {
  createNode,
  type FoldMode,
  type MindMapDoc,
  type MindMapNode,
} from "./types.ts";

export type DropPosition = "before" | "after" | "child";

export interface NodeLocation {
  node: MindMapNode;
  parent: MindMapNode | null;
  index: number;
}

export function findNodeLocation(
  root: MindMapNode,
  id: string,
  parent: MindMapNode | null = null,
  index = -1,
): NodeLocation | null {
  if (root.id === id) {
    return { node: root, parent, index };
  }
  for (let i = 0; i < root.children.length; i++) {
    const found = findNodeLocation(root.children[i]!, id, root, i);
    if (found) return found;
  }
  return null;
}

export function isDescendant(
  ancestor: MindMapNode,
  candidateId: string,
): boolean {
  for (const child of ancestor.children) {
    if (child.id === candidateId || isDescendant(child, candidateId)) {
      return true;
    }
  }
  return false;
}

function convertSubtreeToList(node: MindMapNode): void {
  if (node.kind === "heading") {
    node.kind = "list";
    node.headingLevel = 0;
    node.listMarker = "-";
  }
  for (const child of node.children) {
    convertSubtreeToList(child);
  }
}

function normalizeSubtreeUnderParent(
  node: MindMapNode,
  parent: MindMapNode,
): void {
  if (parent.kind === "list") {
    convertSubtreeToList(node);
    return;
  }

  if (parent.kind === "heading") {
    if (node.kind === "heading") {
      const targetLevel = parent.headingLevel + 1;
      if (targetLevel > 6) {
        convertSubtreeToList(node);
        return;
      }
      const delta = targetLevel - node.headingLevel;
      shiftHeadingLevels(node, delta);
    }
    return;
  }

  // Virtual root: headings remain headings (clamped 1..6), lists remain lists
}

function shiftHeadingLevels(node: MindMapNode, delta: number): void {
  if (node.kind !== "heading") return;
  const nextLevel = node.headingLevel + delta;
  if (nextLevel > 6) {
    convertSubtreeToList(node);
    return;
  }
  node.headingLevel = Math.max(1, nextLevel);
  for (const child of node.children) {
    shiftHeadingLevels(child, delta);
  }
}

/**
 * In Markdown, everything after a heading belongs to it until a heading of the
 * same or a higher rank. Siblings after a heading that would be absorbed on
 * re-parse are raised to that heading's level. Items with checkboxes cannot be
 * headings, so they move before the first heading instead.
 */
function ensureValidHeadingListOrder(parent: MindMapNode): void {
  if (parent.kind === "list") return;
  const beforeHeadings: MindMapNode[] = [];
  const fromFirstHeading: MindMapNode[] = [];
  let level = 0;

  for (const child of parent.children) {
    if (child.kind === "heading") {
      if (level > 0 && child.headingLevel > level) {
        shiftHeadingLevels(child, level - child.headingLevel);
      }
      level = child.headingLevel;
    } else if (level > 0 && child.checkbox === "none") {
      child.kind = "heading";
      child.headingLevel = level;
      child.listMarker = "";
    }
    (child.kind === "heading" ? fromFirstHeading : beforeHeadings).push(child);
  }
  parent.children = [...beforeHeadings, ...fromFirstHeading];
}

export function addChildNode(
  doc: MindMapDoc,
  parentId: string,
  text = "New node",
): MindMapNode | null {
  const loc = findNodeLocation(doc.root, parentId);
  if (!loc) return null;

  const child = createNode({ kind: "list", text });
  loc.node.foldMode = "none";
  loc.node.children.push(child);
  ensureValidHeadingListOrder(loc.node);
  return child;
}

export function addSiblingNode(
  doc: MindMapDoc,
  targetId: string,
  text = "New node",
): MindMapNode | null {
  const loc = findNodeLocation(doc.root, targetId);
  if (!loc || !loc.parent) return null;

  const sibling =
    loc.node.kind === "heading"
      ? createNode({
          kind: "heading",
          headingLevel: loc.node.headingLevel,
          text,
        })
      : createNode({
          kind: "list",
          listMarker: loc.node.listMarker || "-",
          text,
        });

  loc.parent.children.splice(loc.index + 1, 0, sibling);
  return sibling;
}

export function updateNodeText(
  doc: MindMapDoc,
  nodeId: string,
  newText: string,
): boolean {
  const loc = findNodeLocation(doc.root, nodeId);
  if (!loc) return false;
  loc.node.text = newText;

  // Promote virtual root to a real H1 heading so the edited title is persisted
  if (doc.isVirtualRoot && nodeId === doc.root.id) {
    doc.root.kind = "heading";
    doc.root.headingLevel = 1;
    doc.isVirtualRoot = false;
    for (const child of doc.root.children) {
      if (child.kind === "heading" && child.headingLevel <= 1) {
        normalizeSubtreeUnderParent(child, doc.root);
      }
    }
    ensureValidHeadingListOrder(doc.root);
  }
  return true;
}

function splitNodeText(doc: MindMapDoc, node: MindMapNode) {
  return splitTopicText(
    node.text,
    relationsFrom(node, collectAnchors(doc.root)),
  );
}

/** The topic's text for editing, without the links and anchor that make its arrows. */
export function getTopicName(doc: MindMapDoc, node: MindMapNode): string {
  return splitNodeText(doc, node).name;
}

/** Changes the topic's name and keeps its arrows and anchor. */
export function renameTopic(
  doc: MindMapDoc,
  nodeId: string,
  name: string,
): boolean {
  const node = findNodeLocation(doc.root, nodeId)?.node;
  if (!node) return false;
  const text = joinTopicText({ ...splitNodeText(doc, node), name });
  return updateNodeText(doc, nodeId, text);
}

export function addRelation(
  doc: MindMapDoc,
  sourceId: string,
  targetId: string,
): boolean {
  const source = findNodeLocation(doc.root, sourceId)?.node;
  const target = findNodeLocation(doc.root, targetId)?.node;
  if (!source || !target || source === target) return false;
  const exists = listRelations(doc).some(
    (r) => r.sourceId === sourceId && r.targetId === targetId,
  );
  if (exists) return false;

  const anchors = collectAnchors(doc.root);
  const topic = splitNodeText(doc, source);
  let anchor = getAnchor(target.text);
  // No anchor yet, or one that another topic already has
  if (!anchor || anchors.get(anchor) !== target) {
    anchor = createAnchor(anchors);
    const text = joinTopicText({ ...splitNodeText(doc, target), anchor });
    updateNodeText(doc, targetId, text);
  }

  if (topic.wrapped) topic.arrows.push(anchor);
  else topic.wrapped = anchor;
  return updateNodeText(doc, sourceId, joinTopicText(topic));
}

/** Removes an arrow. The target keeps its anchor, since other notes may link to it. */
export function removeRelation(
  doc: MindMapDoc,
  sourceId: string,
  targetId: string,
): boolean {
  const source = findNodeLocation(doc.root, sourceId)?.node;
  if (!source) return false;
  const anchors = collectAnchors(doc.root);
  const text = unlink(source.text, (id) => anchors.get(id)?.id === targetId);
  if (text === source.text) return false;
  return updateNodeText(doc, sourceId, text.trim());
}

export function deleteNode(
  doc: MindMapDoc,
  nodeId: string,
): { deleted: MindMapNode; fallbackSelectionId: string } | null {
  if (doc.root.id === nodeId) return null;
  const loc = findNodeLocation(doc.root, nodeId);
  if (!loc || !loc.parent) return null;

  const isDeleted = (id: string) =>
    id === nodeId || isDescendant(loc.node, id);
  for (const { sourceId, targetId } of listRelations(doc)) {
    if (isDeleted(targetId) && !isDeleted(sourceId)) {
      removeRelation(doc, sourceId, targetId);
    }
  }

  const [deleted] = loc.parent.children.splice(loc.index, 1);
  if (!deleted) return null;

  const siblings = loc.parent.children;
  const fallbackSelectionId =
    siblings[loc.index]?.id ?? siblings[loc.index - 1]?.id ?? loc.parent.id;

  return { deleted, fallbackSelectionId };
}

export function moveNode(
  doc: MindMapDoc,
  sourceId: string,
  targetId: string,
  position: DropPosition,
): boolean {
  if (sourceId === targetId || sourceId === doc.root.id) return false;
  const sourceLoc = findNodeLocation(doc.root, sourceId);
  const targetLoc = findNodeLocation(doc.root, targetId);
  if (!sourceLoc || !sourceLoc.parent || !targetLoc) return false;

  if (isDescendant(sourceLoc.node, targetId)) return false;

  // Cannot drop before/after the root node
  if (position !== "child" && !targetLoc.parent) return false;

  // Remove source from its current parent
  sourceLoc.parent.children.splice(sourceLoc.index, 1);

  // Re-locate target after removal (indices may have shifted if same parent)
  const freshTarget = findNodeLocation(doc.root, targetId);
  if (!freshTarget) return false;

  if (position === "child") {
    freshTarget.node.foldMode = "none";
    normalizeSubtreeUnderParent(sourceLoc.node, freshTarget.node);
    freshTarget.node.children.push(sourceLoc.node);
    ensureValidHeadingListOrder(freshTarget.node);
    return true;
  }

  const destParent = freshTarget.parent!;
  normalizeSubtreeUnderParent(sourceLoc.node, destParent);
  const insertAt =
    position === "before" ? freshTarget.index : freshTarget.index + 1;
  destParent.children.splice(insertAt, 0, sourceLoc.node);
  ensureValidHeadingListOrder(destParent);
  return true;
}

export function toggleCheckboxState(doc: MindMapDoc, nodeId: string): boolean {
  const loc = findNodeLocation(doc.root, nodeId);
  if (!loc) return false;
  const node = loc.node;
  if (node.id === doc.root.id) return false;

  if (node.checkbox === "none") {
    if (node.kind === "heading") {
      convertSubtreeToList(node);
    }
    node.checkbox = "unchecked";
    if (loc.parent) {
      ensureValidHeadingListOrder(loc.parent);
    }
  } else {
    node.checkbox = node.checkbox === "checked" ? "unchecked" : "checked";
  }
  return true;
}

export function removeCheckbox(doc: MindMapDoc, nodeId: string): boolean {
  const loc = findNodeLocation(doc.root, nodeId);
  if (!loc || loc.node.checkbox === "none") return false;
  loc.node.checkbox = "none";
  return true;
}

export function exportNodeToClipboard(
  doc: MindMapDoc,
  nodeId: string,
): string | null {
  const loc = findNodeLocation(doc.root, nodeId);
  if (!loc) return null;
  return serializeSubtree(loc.node);
}

/**
 * Keeps arrows that point at an original topic off its pasted copy: a copied anchor is
 * dropped, or replaced if an arrow inside the copied branch needs it.
 */
function renewUsedAnchors(doc: MindMapDoc, pasted: MindMapNode[]): void {
  const used = collectAnchors(doc.root);
  const nodes = [...pasted];
  for (const node of nodes) nodes.push(...node.children);

  const linked = new Set<string>();
  for (const node of nodes) {
    unlink(node.text, (id) => {
      linked.add(id);
      return false;
    });
  }

  const renewed = new Map<string, string>();
  for (const node of nodes) {
    const anchor = getAnchor(node.text);
    if (!anchor || !used.has(anchor)) continue;
    node.text = removeAnchor(node.text);
    if (!linked.has(anchor) || renewed.has(anchor)) continue;
    const next = createAnchor(used);
    used.set(next, node);
    renewed.set(anchor, next);
    node.text = `${node.text} ^${next}`.trim();
  }
  for (const node of nodes) node.text = relink(node.text, renewed);
}

export function pasteMarkdownUnderNode(
  doc: MindMapDoc,
  parentId: string,
  clipboardText: string,
): MindMapNode[] {
  const trimmed = clipboardText.trim();
  if (!trimmed) return [];

  const parentLoc = findNodeLocation(doc.root, parentId);
  if (!parentLoc) return [];

  const parsed = parseMarkdown(trimmed);
  const nodesToInsert = parsed.isVirtualRoot
    ? parsed.root.children
    : [parsed.root];

  if (nodesToInsert.length === 0) return [];

  renewUsedAnchors(doc, nodesToInsert);

  parentLoc.node.foldMode = "none";
  for (const node of nodesToInsert) {
    normalizeSubtreeUnderParent(node, parentLoc.node);
    parentLoc.node.children.push(node);
  }
  ensureValidHeadingListOrder(parentLoc.node);
  return nodesToInsert;
}

export function setNodeFold(node: MindMapNode, mode: FoldMode): boolean {
  if (node.foldMode === mode) return false;

  // Expanding a recursive foldAll node reveals direct children while keeping collapsible subtrees collapsed
  if (node.foldMode === "foldAll" && mode === "none") {
    for (const child of node.children) {
      if (child.children.length > 0 && child.foldMode === "none") {
        child.foldMode = "foldAll";
      }
    }
  }

  node.foldMode = mode;
  return true;
}

/** Folds nodes at `level` and deeper for display only, as the `initialExpandLevel` option asks. */
export function applyFoldLevel(node: MindMapNode, level: number): void {
  if (level <= 0 && node.children.length > 0 && node.foldMode === "none") {
    node.foldMode = "level";
  }
  for (const child of node.children) applyFoldLevel(child, level - 1);
}

/** Text to match nodes by, which stays the same when arrows are added or removed. */
function textWithoutRelations(node: MindMapNode): string {
  return unlink(removeAnchor(node.text), () => true);
}

/**
 * Carries node ids (and display-only folds) over to a re-parsed tree, matching
 * children by text, so selection, folds and open editors keep their node.
 */
export function reuseNodeIds(prev: MindMapNode, next: MindMapNode): void {
  if (
    textWithoutRelations(prev) === textWithoutRelations(next) &&
    prev.kind === next.kind
  ) {
    next.id = prev.id;
    if (prev.foldMode === "level" && next.foldMode === "none") {
      next.foldMode = "level";
    }
  }
  const prevByText = new Map<string, MindMapNode[]>();
  for (const child of prev.children) {
    const text = textWithoutRelations(child);
    const same = prevByText.get(text);
    if (same) same.push(child);
    else prevByText.set(text, [child]);
  }
  for (const list of prevByText.values()) list.reverse();
  for (const child of next.children) {
    const match = prevByText.get(textWithoutRelations(child))?.pop();
    if (match) reuseNodeIds(match, child);
  }
}

export function foldAllNodes(doc: MindMapDoc): boolean {
  let changed = false;
  const walk = (node: MindMapNode, depth: number) => {
    if (depth >= 1 && node.children.length > 0 && node.foldMode === "none") {
      node.foldMode = "fold";
      changed = true;
    }
    for (const child of node.children) walk(child, depth + 1);
  };
  walk(doc.root, 0);
  return changed;
}

export function unfoldAllNodes(doc: MindMapDoc): boolean {
  let changed = false;
  const walk = (node: MindMapNode) => {
    if (node.foldMode !== "none") {
      node.foldMode = "none";
      changed = true;
    }
    for (const child of node.children) walk(child);
  };
  walk(doc.root);
  return changed;
}

/** Syncs a canvas folded-ID set (from @markmap/view's `fold` event) back onto MindMapDoc nodes. */
export function syncFoldIdsToDoc(
  doc: MindMapDoc,
  foldedIds: ReadonlySet<string>,
): boolean {
  let changed = false;
  const walk = (node: MindMapNode, ancestorFoldAll: boolean) => {
    if (node.children.length > 0) {
      const isFolded = foldedIds.has(node.id);
      if (isFolded) {
        if (!ancestorFoldAll && node.foldMode === "none") {
          if (setNodeFold(node, "fold")) changed = true;
        }
      } else if (node.foldMode !== "none") {
        if (setNodeFold(node, "none")) changed = true;
      }
    }
    const nextAncestorFoldAll = ancestorFoldAll || node.foldMode === "foldAll";
    for (const child of node.children) {
      walk(child, nextAncestorFoldAll);
    }
  };
  walk(doc.root, false);
  return changed;
}

export type MarkmapFrontmatterKey = "theme" | "layout" | "colorScheme";

/** Splits top-level comma-separated YAML flow entries, ignoring commas inside brackets or quotes. */
function splitYamlFlowEntries(inner: string): string[] {
  const parts: string[] = [];
  let start = 0;
  let depth = 0;
  let quote: '"' | "'" | null = null;

  for (let i = 0; i < inner.length; i++) {
    const ch = inner[i]!;
    if (quote) {
      if (ch === quote && inner[i - 1] !== "\\") quote = null;
      continue;
    }
    if (ch === '"' || ch === "'") {
      quote = ch;
    } else if (ch === "[" || ch === "{") {
      depth++;
    } else if (ch === "]" || ch === "}") {
      depth = Math.max(0, depth - 1);
    } else if (ch === "," && depth === 0) {
      parts.push(inner.slice(start, i));
      start = i + 1;
    }
  }
  parts.push(inner.slice(start));
  return parts;
}

export function setFrontmatterMarkmapOption(
  doc: MindMapDoc,
  key: MarkmapFrontmatterKey,
  value: string,
): boolean {
  const prev = doc.frontmatter;
  if (!prev) {
    doc.frontmatter = `---\nmarkmap:\n  ${key}: ${value}\n---`;
    return true;
  }

  const lines = prev.split("\n");
  if (lines.length < 2 || lines[0]?.trim() !== "---") {
    doc.frontmatter = `---\nmarkmap:\n  ${key}: ${value}\n---`;
    return doc.frontmatter !== prev;
  }

  const closeIdx = lines.length - 1;
  const markmapIdx = lines.findIndex(
    (line, idx) => idx > 0 && idx < closeIdx && /^markmap\s*:/.test(line),
  );

  if (markmapIdx === -1) {
    lines.splice(closeIdx, 0, "markmap:", `  ${key}: ${value}`);
    doc.frontmatter = lines.join("\n");
    return doc.frontmatter !== prev;
  }

  const markmapLine = lines[markmapIdx]!;
  const afterColon = markmapLine.replace(/^markmap\s*:\s*(#.*)?/, "").trim();

  // Handle inline/scalar forms: `markmap: {}`, `markmap: true`, `markmap: { theme: cards }`
  if (afterColon.length > 0) {
    const entries: Array<[string, string]> = [];
    const flow = afterColon.match(/^\{(.*)\}\s*(#.*)?$/);
    for (const part of splitYamlFlowEntries(flow?.[1] ?? "")) {
      const sep = part.indexOf(":");
      if (sep === -1) continue;
      const k = part.slice(0, sep).trim();
      const v = part.slice(sep + 1).trim();
      if (k) entries.push([k, v]);
    }
    const existingIdx = entries.findIndex(([k]) => k === key);
    if (existingIdx >= 0) {
      entries[existingIdx] = [key, value];
    } else {
      entries.push([key, value]);
    }
    const blockLines = ["markmap:", ...entries.map(([k, v]) => `  ${k}: ${v}`)];
    lines.splice(markmapIdx, 1, ...blockLines);
    doc.frontmatter = lines.join("\n");
    return doc.frontmatter !== prev;
  }

  // Block mapping under `markmap:`
  let blockEnd = markmapIdx + 1;
  let childIndent = "  ";
  let keyLineIdx = -1;
  const keyRe = new RegExp(`^(\\s+)${key}\\s*:`);

  while (blockEnd < closeIdx) {
    const line = lines[blockEnd]!;
    if (line.trim() === "" || line.trim().startsWith("#")) {
      blockEnd++;
      continue;
    }
    const indentMatch = line.match(/^(\s+)/);
    if (!indentMatch) break;
    if (childIndent === "  ") {
      childIndent = indentMatch[1]!;
    }
    const km = line.match(keyRe);
    if (km) {
      keyLineIdx = blockEnd;
      childIndent = km[1]!;
    }
    blockEnd++;
  }

  if (keyLineIdx >= 0) {
    lines[keyLineIdx] = `${childIndent}${key}: ${value}`;
  } else {
    // Insert right after the last non-blank line in the markmap block
    let insertAt = blockEnd;
    while (insertAt > markmapIdx + 1 && lines[insertAt - 1]!.trim() === "") {
      insertAt--;
    }
    lines.splice(insertAt, 0, `${childIndent}${key}: ${value}`);
  }

  doc.frontmatter = lines.join("\n");
  return doc.frontmatter !== prev;
}
