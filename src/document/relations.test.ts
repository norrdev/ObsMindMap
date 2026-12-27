import { describe, expect, test } from "bun:test";
import {
  addRelation,
  deleteNode,
  exportNodeToClipboard,
  getTopicName,
  pasteMarkdownUnderNode,
  removeRelation,
  renameTopic,
} from "./ops.ts";
import { parseMarkdown } from "./parser.ts";
import { collectAnchors, listRelations, topicLabel } from "./relations.ts";
import { serializeMarkdown } from "./serializer.ts";
import type { MindMapDoc, MindMapNode } from "./types.ts";

/** Finds a topic by the text the map shows for it. */
function find(doc: MindMapDoc, label: string): MindMapNode {
  const anchors = collectAnchors(doc.root);
  const all = [doc.root];
  for (const node of all) all.push(...node.children);
  const found = all.find((n) => topicLabel(n, anchors) === label);
  if (!found) throw new Error(`No topic "${label}"`);
  return found;
}

const arrows = (doc: MindMapDoc) => {
  const anchors = collectAnchors(doc.root);
  const all = [doc.root];
  for (const node of all) all.push(...node.children);
  const label = (id: string) =>
    topicLabel(all.find((n) => n.id === id)!, anchors);
  return listRelations(doc).map(
    (r) => `${label(r.sourceId)} > ${label(r.targetId)}`,
  );
};

const connect = (doc: MindMapDoc, from: string, to: string) =>
  addRelation(doc, find(doc, from).id, find(doc, to).id);

describe("relationships", () => {
  test("wraps the source name in a link and puts an anchor on the target", () => {
    const doc = parseMarkdown("# R\n- Идеи\n  - Футболки\n- [ ] Принты\n");
    expect(connect(doc, "Идеи", "Принты")).toBe(true);
    const saved = serializeMarkdown(doc);
    const id = saved.match(/\^([a-z0-9]+)\n/)![1];
    expect(saved).toBe(
      `# R\n- [Идеи](#^${id})\n  - Футболки\n- [ ] Принты ^${id}\n`,
    );
    expect(arrows(parseMarkdown(saved))).toEqual(["Идеи > Принты"]);
  });

  test("reuses anchors and adds further arrows after the name", () => {
    const doc = parseMarkdown("# R\n- a\n- b ^bb\n- c ^cc\n");
    connect(doc, "a", "b");
    connect(doc, "a", "c");
    expect(connect(doc, "a", "c")).toBe(false);
    expect(connect(doc, "a", "a")).toBe(false);
    expect(serializeMarkdown(doc)).toBe(
      "# R\n- [a](#^bb) [→](#^cc)\n- b ^bb\n- c ^cc\n",
    );
    removeRelation(doc, find(doc, "a").id, find(doc, "b").id);
    expect(serializeMarkdown(doc)).toContain("- a [→](#^cc)\n");
    removeRelation(doc, find(doc, "a").id, find(doc, "c").id);
    expect(serializeMarkdown(doc)).toBe("# R\n- a\n- b ^bb\n- c ^cc\n");
  });

  test.each(["See [[Note]]", "[site](https://a.b)", "x", "`a[0]`", "**b** (c)"])(
    "keeps the name %p intact when connecting and removing",
    (name) => {
      const doc = parseMarkdown(`# R\n- ${name}\n- t ^tt\n`);
      const before = serializeMarkdown(doc);
      connect(doc, name, "t");
      const again = parseMarkdown(serializeMarkdown(doc));
      expect(arrows(again)).toEqual([`${name} > t`]);
      expect(getTopicName(again, again.root.children[0]!)).toBe(name);
      removeRelation(again, find(again, name).id, find(again, "t").id);
      expect(serializeMarkdown(again)).toBe(before);
    },
  );

  test("reads hand-written links and ignores code, self links and missing anchors", () => {
    const doc = parseMarkdown(
      "# R\n- [[#^bb|a]]\n- b ^bb\n- `[c](#^bb)`\n- [d](#^gone)\n- [e](#^ee) ^ee\n- see [b](#^bb) too\n",
    );
    expect(arrows(doc)).toEqual(["a > b", "see b too > b"]);
    expect(getTopicName(doc, doc.root.children[3]!)).toBe("[d](#^gone)");
  });

  test("renaming keeps arrows and the anchor", () => {
    const doc = parseMarkdown("# R\n- [a](#^bb) ^aa\n- [b](#^aa) ^bb\n");
    renameTopic(doc, find(doc, "a").id, "new");
    renameTopic(doc, find(doc, "b").id, "[[Note]]");
    expect(serializeMarkdown(doc)).toBe(
      "# R\n- [new](#^bb) ^aa\n- [[Note]] [→](#^aa) ^bb\n",
    );
  });

  test("deleting a branch unwraps links into it", () => {
    const doc = parseMarkdown("# R\n- [a](#^cc)\n- b\n  - c ^cc\n");
    deleteNode(doc, find(doc, "b").id);
    expect(serializeMarkdown(doc)).toBe("# R\n- a\n");
  });

  test("a pasted copy leaves the original's arrows alone, a cut topic keeps its anchor", () => {
    const doc = parseMarkdown("# R\n- [a](#^bb)\n- b ^bb\n- c\n");
    const b = find(doc, "b");
    const md = exportNodeToClipboard(doc, b.id)!;
    const [copy] = pasteMarkdownUnderNode(doc, find(doc, "c").id, md);
    expect(copy!.text).toBe("b");
    expect(listRelations(doc)).toHaveLength(1);

    deleteNode(doc, b.id);
    const [moved] = pasteMarkdownUnderNode(doc, find(doc, "c").id, md);
    expect(moved!.text).toBe("b ^bb");
  });

  test("a copied branch gets its own arrows", () => {
    const doc = parseMarkdown("# R\n- g\n  - [a](#^cc) [→](#^dd)\n  - c ^cc\n- d ^dd\n");
    const md = exportNodeToClipboard(doc, find(doc, "g").id)!;
    const [copy] = pasteMarkdownUnderNode(doc, doc.root.id, md);
    const [a, c] = copy!.children;
    expect(c!.text).toMatch(/^c \^(?!cc$)/);
    const targets = listRelations(doc)
      .filter((r) => r.sourceId === a!.id)
      .map((r) => r.targetId);
    expect(targets).toEqual([c!.id, find(doc, "d").id]);
    expect(listRelations(doc)).toHaveLength(4);
  });

  test("an exponent at the end of a topic is not an anchor", () => {
    const doc = parseMarkdown("# R\n- E = mc ^2\n");
    const node = doc.root.children[0]!;
    expect(getTopicName(doc, node)).toBe("E = mc ^2");
    renameTopic(doc, node.id, "E = mc ^3");
    expect(serializeMarkdown(doc)).toBe("# R\n- E = mc ^3\n");
  });

  test("connects the root of a note without a title", () => {
    const doc = parseMarkdown("- a\n- b\n", "Note");
    connect(doc, "Note", "b");
    expect(arrows(parseMarkdown(serializeMarkdown(doc)))).toEqual(["Note > b"]);
  });
});
