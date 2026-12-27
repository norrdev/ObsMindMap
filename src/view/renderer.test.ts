import { describe, expect, test } from "bun:test";
import { parseMarkdown } from "../document/parser.ts";
import {
  compileDocToMarkmap,
  parseInlineMarkdown,
  parseMarkmapFrontmatter,
  WIKILINK_PREFIX,
} from "./renderer.ts";

describe("Markmap v1 renderer compilation & WikiLinks", () => {
  test("maps MindMapNode IDs, checkboxes, legacy options, and fold/foldAll flags", () => {
    const doc = parseMarkdown(
      [
        "---",
        "markmap:",
        "  maxWidth: 240",
        "  theme: cards",
        "  layout: two-sided",
        "  colorScheme: auto",
        "---",
        "",
        "# Root",
        "- [ ] Task",
        "<!-- markmap: fold -->",
        "  - Sub",
        "## Deep",
        "<!-- markmap: foldAll -->",
        "- Branch",
        "  - Leaf",
        "",
      ].join("\n"),
    );

    const compiled = compileDocToMarkmap(doc, true);

    expect(compiled.themeName).toBe("cards");
    expect(compiled.layoutName).toBe("two-sided");
    expect(compiled.colorScheme).toBe("auto");
    expect(compiled.options.wrapWidth).toBe(240);
    expect(compiled.options.colorScheme).toBe("dark");
    expect(compiled.root.id).toBe(doc.root.id);
    expect(compiled.root.children.length).toBe(2);

    const taskNode = doc.root.children[0]!;
    const v1Task = compiled.root.children[0]!;
    expect(v1Task.id).toBe(taskNode.id);
    expect(v1Task.data.fold).toBe(true);
    expect(v1Task.data.checked).toBe(false);

    const deepNode = doc.root.children[1]!;
    const branchNode = deepNode.children[0]!;
    expect(compiled.foldedIds).toContain(taskNode.id);
    expect(compiled.foldedIds).toContain(deepNode.id);
    expect(compiled.foldedIds).toContain(branchNode.id);
  });

  test("resolves explicit light/dark colorScheme and defaults to classic/tree", () => {
    const lightDoc = parseMarkdown(
      "---\nmarkmap:\n  colorScheme: light\n  layout: org-chart\n---\n\n# Root\n",
    );
    const res = compileDocToMarkmap(lightDoc, true);
    expect(res.themeName).toBe("classic");
    expect(res.layoutName).toBe("org-chart");
    expect(res.options.colorScheme).toBe("light");
  });

  test("converts [[WikiLink]] and [[Target|Alias]] to link nodes while ignoring code spans", () => {
    const inlines = parseInlineMarkdown(
      "See [[My Note]] and [[Folder/Page|Custom Label]] and `[[Ignored]]`",
    );
    const links = inlines.filter((n) => n.type === "link");
    expect(links.length).toBe(2);
    expect(links[0]).toEqual({
      type: "link",
      url: `${WIKILINK_PREFIX}${encodeURIComponent("My Note")}`,
      children: [{ type: "text", value: "My Note" }],
    });
    expect(links[1]).toEqual({
      type: "link",
      url: `${WIKILINK_PREFIX}${encodeURIComponent("Folder/Page")}`,
      children: [{ type: "text", value: "Custom Label" }],
    });

    const code = inlines.find((n) => n.type === "inlineCode");
    expect(code).toEqual({ type: "inlineCode", value: "[[Ignored]]" });
  });

  test("preserves special characters inside [[WikiLink]] without double-escaping", () => {
    const inlines = parseInlineMarkdown("Check [[R&D|Q&A]]");
    const link = inlines.find((n) => n.type === "link");
    expect(link).toEqual({
      type: "link",
      url: `${WIKILINK_PREFIX}${encodeURIComponent("R&D")}`,
      children: [{ type: "text", value: "Q&A" }],
    });
  });

  test("preserves underscores in snake_case identifiers and URLs while styling standalone _emphasis_", () => {
    const snake = parseInlineMarkdown(
      "Use my_variable_name and https://example.com/foo_bar_baz with _italic_",
    );
    expect(snake).toEqual([
      {
        type: "text",
        value: "Use my_variable_name and https://example.com/foo_bar_baz with ",
      },
      { type: "emphasis", children: [{ type: "text", value: "italic" }] },
    ]);
  });

  test("parses frontmatter flow objects, inline arrays, and block arrays", () => {
    const flow = parseMarkmapFrontmatter(
      '---\nmarkmap: { color: ["#f00", "#0f0"], theme: cards }\n---',
    );
    expect(flow).toEqual({ color: ["#f00", "#0f0"], theme: "cards" });

    const block = parseMarkmapFrontmatter(
      '---\nmarkmap:\n  color:\n    - "#111"\n    - "#222"\n  layout: org-chart\n---',
    );
    expect(block).toEqual({ color: ["#111", "#222"], layout: "org-chart" });
  });

  test("ignores YAML comments and survives invalid YAML", () => {
    const commented = compileDocToMarkmap(
      parseMarkdown(
        "---\nmarkmap:\n  theme: cards # classic | cards\n  layout: org-chart # tree\n---\n\n# Root\n",
      ),
    );
    expect(commented.themeName).toBe("cards");
    expect(commented.layoutName).toBe("org-chart");
    expect(parseMarkmapFrontmatter("---\nmarkmap: [\n---")).toEqual({});
    expect(parseMarkmapFrontmatter("---\nmarkmap: true\n---")).toEqual({});
  });

  test("a code block topic with arrows still shows its first line", () => {
    const doc = parseMarkdown(
      "# Root\n- [→](#^bb) ^aa\n  ```js\n  ```\n- [b](#^aa) ^bb\n",
    );
    const { root } = compileDocToMarkmap(doc);
    expect(root.children.map((c) => c.content)).toEqual([
      [{ type: "text", value: "```js" }],
      [{ type: "text", value: "b" }],
    ]);
  });

  test("shows a note only for extra lines with text", () => {
    const doc = parseMarkdown("# Root\n\n- a\n\n- b\n\n  Details\n");
    const { root } = compileDocToMarkmap(doc);
    expect(root.children.map((c) => c.notes.length)).toEqual([0, 1]);
  });
});
