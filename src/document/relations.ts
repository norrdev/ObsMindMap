import type { MindMapDoc, MindMapNode } from "./types.ts";

/** An arrow from one topic to another, stored as a `#^id` link to the target's block ID. */
export interface Relation {
  sourceId: string;
  targetId: string;
}

/** A topic's Markdown text, taken apart so its name can change without losing its arrows. */
export interface TopicText {
  name: string;
  /** Block ID the link around the name points to */
  wrapped: string | null;
  /** Block IDs of the `[→](#^id)` links after the name */
  arrows: string[];
  /** The topic's own block ID */
  anchor: string | null;
}

/** Whether a block ID is the anchor of another topic in the same note. */
type IsRelation = (id: string) => boolean;

// Digits alone are more likely an exponent, as in "mc ^2"
const ANCHOR_RE = /(?:^|\s+)\^(?!\d+\s*$)([A-Za-z0-9-]+)\s*$/;
// Inline code comes first so links inside it are skipped
const LINK_RE =
  /`[^`]+`|(\s*)(?:\[([^[\]]+)\]\(#\^([A-Za-z0-9-]+)\)|\[\[#\^([A-Za-z0-9-]+)(?:\|([^[\]]+))?\]\])/g;
const LAST_ARROW_RE = /\s*\[→\]\(#\^([A-Za-z0-9-]+)\)$/;
const WRAPPED_RE =
  /^(?:\[([^[\]]+)\]\(#\^([A-Za-z0-9-]+)\)|\[\[#\^([A-Za-z0-9-]+)\|([^[\]]+)\]\])$/;

export function getAnchor(text: string): string | null {
  return text.match(ANCHOR_RE)?.[1] ?? null;
}

export function removeAnchor(text: string): string {
  return text.replace(ANCHOR_RE, "");
}

/** Replaces the links that `matches` accepts with their labels; bare arrows disappear. */
export function unlink(text: string, matches: IsRelation): string {
  return text.replace(
    LINK_RE,
    (link, space, label, id, wikiId, wikiLabel): string => {
      const target = id ?? wikiId;
      if (target === undefined || !matches(target)) return link;
      const shown = label ?? wikiLabel;
      return shown === undefined || shown === "→" ? "" : space + shown;
    },
  );
}

/** Points links at new block IDs, given as old ID to new ID. */
export function relink(text: string, ids: Map<string, string>): string {
  return text.replace(LINK_RE, (link, _space, _label, id, wikiId): string => {
    const next = ids.get(id ?? wikiId);
    return next ? link.replace(`#^${id ?? wikiId}`, `#^${next}`) : link;
  });
}

export function createAnchor(used: Map<string, MindMapNode>): string {
  let anchor: string;
  do anchor = Math.random().toString(36).slice(2, 8);
  while (getAnchor(`^${anchor}`) === null || used.has(anchor));
  return anchor;
}

/** Topics by block ID. If an ID is used twice, the first topic has it. */
export function collectAnchors(root: MindMapNode): Map<string, MindMapNode> {
  const anchors = new Map<string, MindMapNode>();
  const walk = (node: MindMapNode) => {
    const anchor = getAnchor(node.text);
    if (anchor && !anchors.has(anchor)) anchors.set(anchor, node);
    for (const child of node.children) walk(child);
  };
  walk(root);
  return anchors;
}

export function relationsFrom(
  node: MindMapNode,
  anchors: Map<string, MindMapNode>,
): IsRelation {
  return (id) => anchors.has(id) && anchors.get(id) !== node;
}

export function listRelations(doc: MindMapDoc): Relation[] {
  const anchors = collectAnchors(doc.root);
  const relations: Relation[] = [];
  const walk = (node: MindMapNode) => {
    const isRelation = relationsFrom(node, anchors);
    const targets = new Set<string>();
    unlink(node.text, (id) => {
      if (isRelation(id)) targets.add(anchors.get(id)!.id);
      return false;
    });
    for (const targetId of targets) {
      relations.push({ sourceId: node.id, targetId });
    }
    for (const child of node.children) walk(child);
  };
  walk(doc.root);
  return relations;
}

/**
 * The topic's text as the map shows it, without its anchor and relationship links.
 * Empty if the topic has no name, as when it is only a code block.
 */
export function topicLabel(
  node: MindMapNode,
  anchors: Map<string, MindMapNode>,
): string {
  return unlink(
    removeAnchor(node.text),
    relationsFrom(node, anchors),
  ).trim();
}

export function splitTopicText(
  text: string,
  isRelation: IsRelation,
): TopicText {
  let name = removeAnchor(text);
  const arrows: string[] = [];
  let last = name.match(LAST_ARROW_RE);
  while (last && isRelation(last[1]!)) {
    arrows.unshift(last[1]!);
    name = name.slice(0, last.index);
    last = name.match(LAST_ARROW_RE);
  }

  let wrapped: string | null = null;
  const link = name.match(WRAPPED_RE);
  const linkId = link?.[2] ?? link?.[3];
  if (link && linkId && isRelation(linkId)) {
    wrapped = linkId;
    name = link[1] ?? link[4]!;
  }
  return { name, wrapped, arrows, anchor: getAnchor(text) };
}

export function joinTopicText(topic: TopicText): string {
  // Links cannot be nested, and an empty or "→" label would not read back as the name
  const canWrap = !/^$|^→$|[[\]]/.test(topic.name);
  const parts = [topic.name];
  const arrows = [...topic.arrows];
  if (topic.wrapped) {
    if (canWrap) parts[0] = `[${topic.name}](#^${topic.wrapped})`;
    else arrows.unshift(topic.wrapped);
  }
  parts.push(...arrows.map((id) => `[→](#^${id})`));
  if (topic.anchor) parts.push(`^${topic.anchor}`);
  return parts.filter((part) => part !== "").join(" ");
}
