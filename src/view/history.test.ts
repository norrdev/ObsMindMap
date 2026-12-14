import { describe, expect, test } from "bun:test";
import { parseMarkdown } from "../document/parser.ts";
import { getNodePath, HistoryStack, resolveNodeByPath } from "./history.ts";

describe("HistoryStack & node path resolution", () => {
  test("pushes snapshots, undoes, redoes, and truncates redo branch on new edit", () => {
    const history = new HistoryStack(5);
    history.reset("# A\n", []);
    expect(history.canUndo()).toBe(false);
    expect(history.canRedo()).toBe(false);

    history.push("# A\n- B\n", [0]);
    history.push("# A\n- B\n- C\n", [1]);
    expect(history.canUndo()).toBe(true);

    const u1 = history.undo();
    expect(u1?.markdown).toBe("# A\n- B\n");
    expect(u1?.selectedPath).toEqual([0]);
    expect(history.canRedo()).toBe(true);

    const r1 = history.redo();
    expect(r1?.markdown).toBe("# A\n- B\n- C\n");

    history.undo();
    history.push("# A\n- B\n- D\n", [1]);
    expect(history.canRedo()).toBe(false);
  });

  test("resolves node paths consistently across re-parses", () => {
    const md = "# Root\n- One\n  - Two\n";
    const doc1 = parseMarkdown(md);
    const two1 = doc1.root.children[0]!.children[0]!;
    const path = getNodePath(doc1.root, two1.id);
    expect(path).toEqual([0, 0]);

    const doc2 = parseMarkdown(md);
    const resolved = resolveNodeByPath(doc2.root, path!);
    expect(resolved.text).toBe("Two");
  });
});
