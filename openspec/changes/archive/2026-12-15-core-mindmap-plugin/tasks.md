# Tasks

## 1. Plugin Scaffolding & Build Setup

- [x] 1.1 Add Obsidian plugin dependencies (`obsidian`, `markmap-lib`, `markmap-view`, `markmap-common`) to `package.json`, create `manifest.json` (`isDesktopOnly: true`), `styles.css`, and a Bun build script (`build.ts`) that outputs CommonJS `main.js` with `obsidian` external; verify `bun install` and `bun run build` succeed and emit `main.js`
- [x] 1.2 Update `tsconfig.json` for browser DOM + Obsidian plugin compilation and verify `bunx tsc --noEmit` passes on the initial `src/main.ts` plugin skeleton

## 2. Markmap Hybrid Markdown Document Layer

- [x] 2.1 Implement `src/document/types.ts` and `src/document/parser.ts` to parse YAML frontmatter (verbatim), ATX headings (`#`–`######`), unordered/ordered lists, task checkboxes (`- [ ]` / `- [x]`), `<!-- markmap: fold -->` comments, and virtual roots for multi-root/list-only files; verify with `bun test` unit tests covering hybrid, list-only, and frontmatter documents
- [x] 2.2 Implement `src/document/serializer.ts` to serialize `MindMapDoc` back to Markmap Markdown preserving frontmatter, node kinds, checkboxes, and fold markers, plus a new-mindmap template (`markmap: {}` frontmatter + `# Title` + `- ` list); verify round-trip fidelity with `bun test`
- [x] 2.3 Implement pure tree mutation operations in `src/document/ops.ts` (add child, add sibling, edit text, delete subtree, move before/after/as-child with cycle prevention, toggle/set checkbox, heading-to-list normalization on reparenting/checkboxing, and subtree clipboard serialize/parse); verify all operations and edge cases pass in `bun test`

## 3. Markmap Renderer & WikiLink Support

- [x] 3.1 Implement `src/view/renderer.ts` wrapping `markmap-lib` and `markmap-view` to compile `MindMapDoc` with Markmap frontmatter options, attach `data-node-id` attributes to rendered SVG node groups, preserve D3 zoom/pan transform across re-renders, and expose `fit()`, `zoomIn()`, `zoomOut()`, `foldAll()`, and `unfoldAll()`; verify TypeScript compilation and unit test node-ID mapping
- [x] 3.2 Add Obsidian `[[WikiLink]]` / `[[Target|Alias]]` rendering to `src/view/renderer.ts` as `<a class="internal-link" data-href="...">` and wire click handling to `app.workspace.openLinkText(...)` without triggering inline edit; verify wiki-link HTML conversion with `bun test`

## 4. Interactive Visual Editor & Toolbar

- [x] 4.1 Implement single-node selection highlighting and FreeMind/XMind keyboard navigation in `src/view/interactions.ts` (arrow keys, `Tab`/`Insert` add child, `Enter` add sibling, `F2` edit, `Delete`/`Backspace` delete subtree, `Cmd/Ctrl+Enter` toggle checkbox, `Cmd/Ctrl+Z` / `Cmd/Ctrl+Shift+Z` undo/redo) and verify bundle builds cleanly
- [x] 4.2 Implement inline text editing overlay (`<textarea>` positioned over the node bounding box, `Enter` commits, `Escape` cancels) and independent clickable checkbox interception in `src/view/interactions.ts`; verify bundle builds cleanly
- [x] 4.3 Implement pointer drag-and-drop reparenting/reordering (5px drag threshold, visual before/after/child drop indicator, D3 pan isolation, invalid self/descendant rejection) and context menu (Add child, Edit, Toggle/Remove checkbox, Cut, Copy, Paste, Delete) in `src/view/interactions.ts`; verify bundle builds cleanly
- [x] 4.4 Implement Markdown clipboard copy/cut/paste (`Cmd/Ctrl+C`, `Cmd/Ctrl+X`, `Cmd/Ctrl+V`), snapshot-based undo/redo history stack in `src/view/history.ts`, and the compact canvas toolbar (`Fit`, `+`, `-`, `Fold all`, `Unfold all`, `Undo`, `Redo`); verify history stack behavior with `bun test`

## 5. Obsidian Workspace Integration

- [x] 5.1 Implement `MindMapView` extending `TextFileView` in `src/view/MindMapView.ts` with `setViewData`/`getViewData`/`requestSave`, echo-suppression for split-pane sync, and header toggle button ("Open as Markdown"); verify `bun run build` succeeds
- [x] 5.2 Wire plugin registration in `src/main.ts`: register `MindMapView`, auto-open `.md` files with `markmap` YAML frontmatter (with per-leaf opt-out when switched to Markdown), and register commands + ribbon/folder action for "Create new MindMap", "Open as MindMap", and "Open as Markdown"; verify `bun run build` and `bun test` pass

## 6. End-to-End Verification

- [ ] 6.1 Run full `bun test`, `bunx tsc --noEmit`, and `bun run build`, and verify the built plugin (`main.js`, `manifest.json`, `styles.css`) loads in Obsidian for creating a new mind map, editing/dragging/copy-pasting nodes, toggling checkboxes, clicking `[[WikiLink]]`s, and syncing in split-pane view
