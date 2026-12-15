# Tasks

## 1. Document Layer: Fold Magic Comments & Frontmatter Updates

- [ ] 1.1 Replace `MindMapNode.folded: boolean` with `foldMode: "none" | "fold" | "foldAll"` in `src/document/types.ts`, update `src/document/parser.ts` to parse inline and next-line `<!-- markmap: fold -->`, `<!-- markmap: foldAll -->`, `<!-- fold -->`, `<!-- fold all -->`, and `<!-- fold recursively -->`, and update `src/document/serializer.ts` to emit canonical `<!-- markmap: fold -->` / `<!-- markmap: foldAll -->`; verify round-trip and shorthand parsing with `bun test src/document/document.test.ts`
- [ ] 1.2 Add `setNodeFold` (pushing `"foldAll"` to collapsible direct children when expanding a `"foldAll"` node), `foldAllNodes`, `unfoldAllNodes`, and non-destructive `setFrontmatterMarkmapOption` (`theme`, `layout`, `colorScheme`) in `src/document/ops.ts` (updating existing `addChildNode`/`moveNode`/`pasteMarkdownUnderNode` to clear `foldMode` to `"none"`); verify all edge cases (expanding `foldAll`, missing frontmatter, existing unrelated keys, `markmap: {}`, `markmap: true`, existing block) pass in `bun test src/document/document.test.ts`

## 2. Renderer: Markmap v1 Themes, Layouts & Fold Sync

- [ ] 2.1 Upgrade dependencies in `package.json` to `@markmap/view` (v1.x), remove legacy `markmap-view` (and `markmap-common` if unused after migration), and verify `bun install` and `bun run build` succeed cleanly with only Markmap v1 bundled and `obsidian`/`electron` external
- [ ] 2.2 Update `src/view/renderer.ts` to use `@markmap/view` v1 with frontmatter `theme` (`classic` | `cards` | `minimal`), `layout` (`tree` | `two-sided` | `org-chart`), and `colorScheme` (`auto` | `light` | `dark`, resolving `auto` from Obsidian's `theme-dark` body class), preserve `data-node-id` stamping, `[[WikiLink]]` handling, checkbox state sync, and `foldMode` (`fold` / `foldAll`) compilation, and emit `onToggleFold(nodeId, folded)` when a fold indicator is clicked; verify compilation and option/fold mapping in `bun test src/view/renderer.test.ts`

## 3. Interactive Toolbar, View Wiring & Layout-Aware Drag-and-Drop

- [ ] 3.1 Add compact `theme` and `layout` `<select>` controls and `updateViewOptions(theme, layout)` to `src/view/toolbar.ts` and style them in `styles.css` (including selection/checkbox styling compatible with `classic`, `cards`, and `minimal` themes in both light and dark modes); verify `bun run typecheck` and `bun run build` succeed
- [ ] 3.2 Wire `onToggleFold` (using `commitMutation(nodeId, false, true)` to avoid double-render flicker), `onFoldAll`, `onUnfoldAll`, `onThemeChange`, `onLayoutChange`, and `this.registerEvent(this.app.workspace.on("css-change", ...))` theme tracking in `src/view/MindMapView.ts` so all fold and theme/layout changes persist to Markdown with undo/redo and echo-suppression; verify `bun run typecheck` and `bun run build` succeed
- [ ] 3.3 Adapt drag-and-drop drop-zone calculation (`before` / `after` / `child`) and inline editor positioning in `src/view/interactions.ts` / `src/view/interaction-logic.ts` for `two-sided` and `org-chart` layouts, and guard `ArrowRight` against entering collapsed (`foldMode !== "none"`) nodes; verify with unit tests for `computeDropPosition` (all layouts) and folded `ArrowRight` via `bun test`, plus `bun run typecheck` and `bun run build`

## 4. End-to-End Verification

- [ ] 4.1 Run full `bun test`, `bun run typecheck`, and `bun run build`, and verify the plugin loads cleanly in Obsidian with theme/layout switching, `colorScheme: auto` dark/light tracking, and persistent `<!-- markmap: fold -->` / `<!-- markmap: foldAll -->` comments across reloads and split-pane views
