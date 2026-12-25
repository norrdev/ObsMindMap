import { describe, expect, test } from "bun:test";
import {
  addChildNode,
  addSiblingNode,
  deleteNode,
  exportNodeToClipboard,
  foldAllNodes,
  moveNode,
  pasteMarkdownUnderNode,
  removeCheckbox,
  setFrontmatterMarkmapOption,
  setNodeFold,
  toggleCheckboxState,
  unfoldAllNodes,
  updateNodeText,
} from "./ops.ts";
import { parseMarkdown } from "./parser.ts";
import { createNewMindMapMarkdown, serializeMarkdown } from "./serializer.ts";
import type { MindMapDoc, MindMapNode } from "./types.ts";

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
    expect(backend.foldMode).toBe("fold");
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

  test("parses canonical and shorthand fold/foldAll magic comments and serializes canonically", () => {
    const input = [
      "# Root",
      "## Inline Fold <!-- fold -->",
      "- A",
      "## Next Line FoldAll",
      "<!-- markmap: foldAll -->",
      "- B <!-- fold all -->",
      "  - B1",
      "- C <!-- fold recursively -->",
      "  - C1",
      "",
    ].join("\n");

    const doc = parseMarkdown(input);
    const h1 = doc.root.children[0]!;
    const h2 = doc.root.children[1]!;
    expect(h1.text).toBe("Inline Fold");
    expect(h1.foldMode).toBe("fold");
    expect(h2.text).toBe("Next Line FoldAll");
    expect(h2.foldMode).toBe("foldAll");
    expect(h2.children[0]!.text).toBe("B");
    expect(h2.children[0]!.foldMode).toBe("foldAll");
    expect(h2.children[1]!.text).toBe("C");
    expect(h2.children[1]!.foldMode).toBe("foldAll");

    expect(serializeMarkdown(doc)).toBe(
      [
        "# Root",
        "## Inline Fold",
        "<!-- markmap: fold -->",
        "- A",
        "## Next Line FoldAll",
        "<!-- markmap: foldAll -->",
        "- B",
        "  <!-- markmap: foldAll -->",
        "  - B1",
        "- C",
        "  <!-- markmap: foldAll -->",
        "  - C1",
        "",
      ].join("\n"),
    );
  });
});

describe("files survive a round trip", () => {
  const cases: Record<string, string> = {
    "blank lines between paragraphs":
      "# T\n\nFirst.\n\nSecond.\n\n---\n\n- a\n\nAfter the list.\n",
    "bullets nested in numbered items":
      "# T\n1. One\n   - Sub\n10. Ten\n    - Sub\n",
    "code opened on the bullet line":
      "# T\n- ```py\n  # comment\n\n  x = 1\n  ```\n- Next\n## After\n",
    "code fence inside a longer fence":
      "# T\n````md\n```js\n# a\n\n- b\n```\n````\n## After\n",
  };
  for (const [name, input] of Object.entries(cases)) {
    test(name, () => {
      expect(serializeMarkdown(parseMarkdown(input))).toBe(input);
    });
  }
});

describe("code fences", () => {
  const childTexts = (md: string) =>
    parseMarkdown(md).root.children.map((c) => c.text);

  test("deleting a code item keeps the rest of the file", () => {
    const doc = parseMarkdown(
      "# T\n- ```py\n  x = 1\n  ```\n- Keep\n## Chapter\n",
    );
    deleteNode(doc, doc.root.children[0]!.id);
    expect(serializeMarkdown(doc)).toBe("# T\n- Keep\n## Chapter\n");
  });

  test("inline triple backticks do not open a block", () => {
    expect(childTexts("# T\n```code``` here\n## Next\n")).toEqual(["Next"]);
  });

  test("a shorter fence does not close a longer one", () => {
    expect(childTexts("# T\n````md\n```\n# a\n```\n````\n## Next\n")).toEqual([
      "Next",
    ]);
  });

  test("a block left open on a bullet ends with that item", () => {
    expect(childTexts("# T\n- ```js\n- Next\n")).toEqual(["", "Next"]);
  });

  test("a fold comment is not written into the code", () => {
    const doc = parseMarkdown("# T\n- ```py\n  x\n  ```\n  - child\n");
    foldAllNodes(doc);
    const reopened = parseMarkdown(serializeMarkdown(doc)).root.children[0]!;
    expect(reopened.foldMode).toBe("fold");
    expect(reopened.extraLines.map((l) => l.trim())).toEqual([
      "```py",
      "x",
      "```",
    ]);
    expect(reopened.children.length).toBe(1);
  });
});

describe("extra lines follow their node", () => {
  test("moving an item deeper re-indents its code block", () => {
    const doc = parseMarkdown(
      "# R\n- a\n  - b\n- c\n  ```\n    code\n\n  ```\n",
    );
    const [a, c] = doc.root.children;
    moveNode(doc, c!.id, a!.children[0]!.id, "child");
    expect(serializeMarkdown(doc)).toBe(
      "# R\n- a\n  - b\n    - c\n      ```\n        code\n\n      ```\n",
    );
  });

  test("turning a heading into a checkbox indents its text", () => {
    const doc = parseMarkdown("# R\n## Part\n```\ncode\n```\n- x\n");
    toggleCheckboxState(doc, doc.root.children[0]!.id);
    expect(serializeMarkdown(doc)).toBe(
      "# R\n- [ ] Part\n  ```\n  code\n  ```\n  - x\n",
    );
  });

  test("tab-indented text stays inside its item", () => {
    const doc = parseMarkdown("- a\n\t- b\n\t\t```\n\t\tcode\n\t\t```\n");
    const out = serializeMarkdown(doc);
    expect(out).toBe("- a\n  - b\n      ```\n      code\n      ```\n");
  });

  test("wide bullet spacing does not change the code", () => {
    const doc = parseMarkdown("-   ```\n    code\n    ```\n");
    expect(serializeMarkdown(doc)).toBe("- ```\n  code\n  ```\n");
  });

  test("text after a list stays outside it when the list moves", () => {
    const doc = parseMarkdown("# R\n- a\n- b\n\nOutro\n");
    const [a, b] = doc.root.children;
    moveNode(doc, b!.id, a!.id, "child");
    expect(serializeMarkdown(doc)).toBe("# R\n- a\n  - b\n\nOutro\n");
  });
});

describe("saved structure matches the map", () => {
  type Tree = [string, Tree[]];
  const shape = (node: MindMapNode): Tree => [
    node.text,
    node.children.map(shape),
  ];
  const expectSameAfterReopen = (doc: MindMapDoc) =>
    expect(shape(parseMarkdown(serializeMarkdown(doc), "Note").root)).toEqual(
      shape(doc.root),
    );

  test("adding a child to a note with several H1 headings", () => {
    const doc = parseMarkdown("# A\n# B\n", "Note");
    addChildNode(doc, doc.root.id, "New");
    expect(doc.root.children.map((c) => c.text)).toEqual(["A", "B", "New"]);
    expectSameAfterReopen(doc);
  });

  test("moving a sub-heading next to a top-level heading", () => {
    const doc = parseMarkdown("# A\n## A1\n### Deep\n# B\n", "Note");
    const [a, b] = doc.root.children;
    moveNode(doc, a!.children[0]!.id, b!.id, "after");
    expect(doc.root.children.map((c) => c.text)).toEqual(["A", "B", "A1"]);
    expectSameAfterReopen(doc);
  });

  test("adding a checkbox to an H1", () => {
    const doc = parseMarkdown("# A\n# B\n# C\n", "Note");
    toggleCheckboxState(doc, doc.root.children[1]!.id);
    expectSameAfterReopen(doc);
  });

  test("a file title without a line of its own cannot get a checkbox", () => {
    const doc = parseMarkdown("# A\n# B\n", "Note");
    expect(toggleCheckboxState(doc, doc.root.id)).toBe(false);
  });

  test("moving a heading between deeper siblings", () => {
    const doc = parseMarkdown("# R\n### a\n### b\n## z\n");
    const [a, , z] = doc.root.children;
    moveNode(doc, z!.id, a!.id, "after");
    expect(doc.root.children.map((c) => c.text)).toEqual(["a", "z", "b"]);
    expectSameAfterReopen(doc);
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

  test("expanding a foldAll node pushes foldAll to collapsible direct children", () => {
    const doc = parseMarkdown(
      "# Root\n## Section\n<!-- markmap: foldAll -->\n- Leaf\n- Branch\n  - Deep\n",
    );
    const section = doc.root.children[0]!;
    expect(setNodeFold(section, "none")).toBe(true);
    expect(section.foldMode).toBe("none");
    expect(section.children[0]!.foldMode).toBe("none");
    expect(section.children[1]!.foldMode).toBe("foldAll");
    expect(serializeMarkdown(doc)).toBe(
      "# Root\n## Section\n- Leaf\n- Branch\n  <!-- markmap: foldAll -->\n  - Deep\n",
    );
  });

  test("foldAllNodes and unfoldAllNodes persist fold comments across the tree", () => {
    const doc = parseMarkdown("# Root\n- A\n  - A1\n- Leaf\n");
    expect(foldAllNodes(doc)).toBe(true);
    expect(serializeMarkdown(doc)).toBe(
      "# Root\n- A\n  <!-- markmap: fold -->\n  - A1\n- Leaf\n",
    );
    expect(unfoldAllNodes(doc)).toBe(true);
    expect(serializeMarkdown(doc)).toBe("# Root\n- A\n  - A1\n- Leaf\n");
  });

  test("updates markmap frontmatter options non-destructively across YAML forms", () => {
    const noFm = parseMarkdown("# Root\n- A\n");
    expect(setFrontmatterMarkmapOption(noFm, "theme", "cards")).toBe(true);
    expect(noFm.frontmatter).toBe("---\nmarkmap:\n  theme: cards\n---");

    const unrelated = parseMarkdown("---\ntags: [work]\n---\n\n# Root\n");
    expect(setFrontmatterMarkmapOption(unrelated, "layout", "two-sided")).toBe(
      true,
    );
    expect(unrelated.frontmatter).toBe(
      "---\ntags: [work]\nmarkmap:\n  layout: two-sided\n---",
    );

    const emptyObj = parseMarkdown("---\nmarkmap: {}\n---\n\n# Root\n");
    expect(setFrontmatterMarkmapOption(emptyObj, "theme", "minimal")).toBe(
      true,
    );
    expect(emptyObj.frontmatter).toBe("---\nmarkmap:\n  theme: minimal\n---");

    const boolForm = parseMarkdown("---\nmarkmap: true\n---\n\n# Root\n");
    expect(setFrontmatterMarkmapOption(boolForm, "layout", "org-chart")).toBe(
      true,
    );
    expect(boolForm.frontmatter).toBe(
      "---\nmarkmap:\n  layout: org-chart\n---",
    );

    const flowWithArray = parseMarkdown(
      '---\nmarkmap: { color: ["#f00", "#0f0"], maxWidth: 200 }\n---\n\n# Root\n',
    );
    expect(setFrontmatterMarkmapOption(flowWithArray, "theme", "cards")).toBe(
      true,
    );
    expect(flowWithArray.frontmatter).toBe(
      '---\nmarkmap:\n  color: ["#f00", "#0f0"]\n  maxWidth: 200\n  theme: cards\n---',
    );

    const existingBlock = parseMarkdown(
      "---\ntitle: Demo\nmarkmap:\n  colorFreezeLevel: 2\n  theme: classic\nauthor: me\n---\n\n# Root\n",
    );
    expect(setFrontmatterMarkmapOption(existingBlock, "theme", "cards")).toBe(
      true,
    );
    expect(
      setFrontmatterMarkmapOption(existingBlock, "layout", "two-sided"),
    ).toBe(true);
    expect(existingBlock.frontmatter).toBe(
      "---\ntitle: Demo\nmarkmap:\n  colorFreezeLevel: 2\n  theme: cards\n  layout: two-sided\nauthor: me\n---",
    );
    const commented = parseMarkdown(
      "---\nmarkmap: # options\n  theme: cards\n---\n\n# Root\n",
    );
    setFrontmatterMarkmapOption(commented, "theme", "minimal");
    expect(commented.frontmatter).toBe(
      "---\nmarkmap: # options\n  theme: minimal\n---",
    );

    const commentedFlow = parseMarkdown(
      "---\nmarkmap: { maxWidth: 200 } # options\n---\n\n# Root\n",
    );
    setFrontmatterMarkmapOption(commentedFlow, "theme", "minimal");
    expect(commentedFlow.frontmatter).toBe(
      "---\nmarkmap:\n  maxWidth: 200\n  theme: minimal\n---",
    );

    // Idempotent when unchanged
    expect(setFrontmatterMarkmapOption(existingBlock, "theme", "cards")).toBe(
      false,
    );
  });
});
