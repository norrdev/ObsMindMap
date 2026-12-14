import { describe, expect, test } from "bun:test";
import { parseMarkdown } from "../document/parser.ts";
import { compileDocToMarkmap, renderWikiLinks } from "./renderer.ts";

describe("Markmap renderer compilation & WikiLinks", () => {
  test("maps MindMapNode IDs and fold flags onto IPureNode payloads", () => {
    const doc = parseMarkdown(
      "---\nmarkmap:\n  maxWidth: 240\n---\n\n# Root\n- [ ] Task\n<!-- markmap: fold -->\n  - Sub\n",
    );
    const { root, options } = compileDocToMarkmap(doc);

    expect(options.maxWidth).toBe(240);
    expect(root.payload?.nodeId).toBe(doc.root.id);
    expect(root.children.length).toBe(1);

    const taskNode = doc.root.children[0]!;
    const pureTask = root.children[0]!;
    expect(pureTask.payload?.nodeId).toBe(taskNode.id);
    expect(pureTask.payload?.fold).toBe(1);
    expect(pureTask.content).toContain('data-mm-checkbox="1"');
    expect(pureTask.children[0]!.payload?.nodeId).toBe(
      taskNode.children[0]!.id,
    );
  });

  test("converts [[WikiLink]] and [[Target|Alias]] while ignoring code spans", () => {
    const html = renderWikiLinks(
      "See [[My Note]] and [[Folder/Page|Custom Label]] and `[[Ignored]]`",
    );
    expect(html).toContain(
      '<a class="internal-link" data-href="My Note">My Note</a>',
    );
    expect(html).toContain(
      '<a class="internal-link" data-href="Folder/Page">Custom Label</a>',
    );
    // When rendered through markdown-it, backticks become <code>...</code>
    const withCode = renderWikiLinks(
      "Link [[One]] and <code>[[NotLink]]</code> and <pre>[[AlsoNot]]</pre>",
    );
    expect(withCode).toContain(
      '<a class="internal-link" data-href="One">One</a>',
    );
    expect(withCode).toContain("<code>[[NotLink]]</code>");
    expect(withCode).toContain("<pre>[[AlsoNot]]</pre>");
  });

  test("does not double-escape HTML entities inside [[WikiLink]]", () => {
    const doc = parseMarkdown("# Root\n- Check [[R&D|Q&A]]\n");
    const { root } = compileDocToMarkmap(doc);
    const html = root.children[0]!.content;
    expect(html).toContain(
      '<a class="internal-link" data-href="R&amp;D">Q&amp;A</a>',
    );
    expect(html).not.toContain("&amp;amp;");
  });
});
