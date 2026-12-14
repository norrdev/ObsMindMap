import { describe, expect, test } from "bun:test";
import {
  addChildNode,
  addSiblingNode,
  deleteNode,
  exportNodeToClipboard,
  moveNode,
  pasteMarkdownUnderNode,
  removeCheckbox,
  toggleCheckboxState,
  updateNodeText,
} from "./ops.ts";
import { parseMarkdown } from "./parser.ts";
import { createNewMindMapMarkdown, serializeMarkdown } from "./serializer.ts";

describe("parseMarkdown & serializeMarkdown", () => {
  test("round-trips hybrid headings, lists, checkboxes, frontmatter, and fold markers", () => {
    const input = [
      "---",
      "markmap:",
      "  colorFreezeLevel: 2",
      "---",
      "",
      "# Project Plan",
      "## Backend",
      "<!-- markmap: fold -->",
      "- [ ] Set up API",
      "  - [x] Auth middleware",
      "  - Rate limiting",
      "## Frontend",
      "1. Build canvas",
      "2. Add [[WikiLink|Shortcuts]]",
      "",
    ].join("\n");

    const doc = parseMarkdown(input);
    expect(doc.isVirtualRoot).toBe(false);
    expect(doc.frontmatter).toBe("---\nmarkmap:\n  colorFreezeLevel: 2\n---");
    expect(doc.root.kind).toBe("heading");
    expect(doc.root.text).toBe("Project Plan");
    expect(doc.root.children.length).toBe(2);

    const backend = doc.root.children[0]!;
    expect(backend.kind).toBe("heading");
    expect(backend.headingLevel).toBe(2);
    expect(backend.folded).toBe(true);
    expect(backend.children[0]!.checkbox).toBe("unchecked");
    expect(backend.children[0]!.children[0]!.checkbox).toBe("checked");

    expect(serializeMarkdown(doc)).toBe(input);
  });

  test("handles list-only files with a virtual root", () => {
    const input = "- Alpha\n  - Beta\n- Gamma\n";
    const doc = parseMarkdown(input, "Notes");
    expect(doc.isVirtualRoot).toBe(true);
    expect(doc.root.text).toBe("Notes");
    expect(doc.root.children.length).toBe(2);
    expect(serializeMarkdown(doc)).toBe(input);
  });

  test("preserves fenced code blocks without parsing # inside them as headings", () => {
    const input =
      "# Code\n- Example\n```bash\n# not a heading\n- not a list\n```\n";
    const doc = parseMarkdown(input);
    expect(doc.root.children.length).toBe(1);
    expect(doc.root.children[0]!.extraLines).toEqual([
      "```bash",
      "# not a heading",
      "- not a list",
      "```",
    ]);
    expect(serializeMarkdown(doc)).toBe(input);
  });

  test("creates new mind map template with markmap frontmatter, H1 root, and bullet list", () => {
    const md = createNewMindMapMarkdown("My Map");
    expect(md).toContain("---\nmarkmap:");
    expect(md).toContain("\n# My Map\n- Idea 1\n");
  });
});

describe("tree mutation operations", () => {
  test("adds children, siblings, updates text, and deletes subtrees", () => {
    const doc = parseMarkdown("# Root\n- A\n- B\n");
    const nodeA = doc.root.children[0]!;

    const child = addChildNode(doc, nodeA.id, "A1");
    expect(child).not.toBeNull();
    const sib = addSiblingNode(doc, nodeA.id, "A-sib");
    expect(sib).not.toBeNull();
    updateNodeText(doc, sib!.id, "A-renamed");

    expect(serializeMarkdown(doc)).toBe(
      "# Root\n- A\n  - A1\n- A-renamed\n- B\n",
    );

    const del = deleteNode(doc, nodeA.id);
    expect(del?.fallbackSelectionId).toBe(sib!.id);
    expect(serializeMarkdown(doc)).toBe("# Root\n- A-renamed\n- B\n");
  });

  test("normalizes headings to list items when reparented under a list item", () => {
    const doc = parseMarkdown("# Root\n- Leaf\n## Section\n### Sub\n");
    const leaf = doc.root.children[0]!;
    const section = doc.root.children[1]!;
    expect(moveNode(doc, section.id, leaf.id, "child")).toBe(true);

    expect(serializeMarkdown(doc)).toBe(
      "# Root\n- Leaf\n  - Section\n    - Sub\n",
    );
  });

  test("shifts heading levels when moving heading under another heading", () => {
    const doc = parseMarkdown("# Root\n## A\n### A1\n## B\n");
    const a = doc.root.children[0]!;
    const b = doc.root.children[1]!;

    expect(moveNode(doc, a.id, b.id, "child")).toBe(true);
    expect(serializeMarkdown(doc)).toBe("# Root\n## B\n### A\n#### A1\n");
  });

  test("rejects moving a node onto itself or its own descendant", () => {
    const doc = parseMarkdown("# Root\n- Parent\n  - Child\n");
    const parent = doc.root.children[0]!;
    const child = parent.children[0]!;

    expect(moveNode(doc, parent.id, parent.id, "child")).toBe(false);
    expect(moveNode(doc, parent.id, child.id, "child")).toBe(false);
    expect(moveNode(doc, parent.id, child.id, "before")).toBe(false);
  });

  test("toggles checkbox independently and converts heading to list when adding checkbox", () => {
    const doc = parseMarkdown("# Root\n## Task Section\n### Sub\n");
    const sec = doc.root.children[0]!;

    expect(toggleCheckboxState(doc, sec.id)).toBe(true);
    expect(serializeMarkdown(doc)).toBe(
      "# Root\n- [ ] Task Section\n  - Sub\n",
    );

    expect(toggleCheckboxState(doc, sec.id)).toBe(true);
    expect(serializeMarkdown(doc)).toBe(
      "# Root\n- [x] Task Section\n  - Sub\n",
    );

    expect(removeCheckbox(doc, sec.id)).toBe(true);
    expect(serializeMarkdown(doc)).toBe("# Root\n- Task Section\n  - Sub\n");
  });

  test("serializes subtree for clipboard and pastes under another node", () => {
    const doc = parseMarkdown("# Root\n- Source\n  - [x] Done\n- Target\n");
    const source = doc.root.children[0]!;
    const target = doc.root.children[1]!;

    const copied = exportNodeToClipboard(doc, source.id);
    expect(copied).toBe("- Source\n  - [x] Done");

    const inserted = pasteMarkdownUnderNode(doc, target.id, copied!);
    expect(inserted.length).toBe(1);
    expect(serializeMarkdown(doc)).toBe(
      "# Root\n- Source\n  - [x] Done\n- Target\n  - Source\n    - [x] Done\n",
    );
  });

  test("preserves fenced code block at the top of a file before any heading or list", () => {
    const input = "```ts\nconst x = 1;\n```\n- After\n";
    const doc = parseMarkdown(input);
    const out = serializeMarkdown(doc);
    expect(out).toContain("```ts\nconst x = 1;\n```");
    expect(out).toContain("- After");
  });

  test("promotes virtual root to H1 when edited so the title persists", () => {
    const doc = parseMarkdown("- Alpha\n- Beta\n", "Notes");
    expect(doc.isVirtualRoot).toBe(true);
    expect(updateNodeText(doc, doc.root.id, "My Map")).toBe(true);
    expect(doc.isVirtualRoot).toBe(false);
    expect(serializeMarkdown(doc)).toBe("# My Map\n- Alpha\n- Beta\n");
  });

  test("keeps valid heading/list order when adding child after heading siblings under # Root", () => {
    const doc = parseMarkdown("# Root\n## Branch A\n");
    const added = addChildNode(doc, doc.root.id, "Branch B");
    expect(added).not.toBeNull();
    const saved = serializeMarkdown(doc);
    expect(saved).toBe("# Root\n## Branch A\n## Branch B\n");
    // Re-parse confirms Branch B stays a direct child of Root, not swallowed under Branch A
    const reparsed = parseMarkdown(saved);
    expect(reparsed.root.children.length).toBe(2);
    expect(reparsed.root.children[1]!.text).toBe("Branch B");
  });
});
