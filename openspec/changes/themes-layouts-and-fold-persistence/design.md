# Design

## Context

See [proposal.md](./proposal.md) for motivation and scope.

Current architecture:

- `src/document/` (`types.ts`, `parser.ts`, `serializer.ts`, `ops.ts`) parses/serializes hybrid Markmap Markdown, currently storing `folded: boolean` and only recognizing `<!-- markmap: fold -->`.
- `src/view/renderer.ts` wraps `markmap-view@0.18.13` + `markmap-lib`, which only supports the classic right-growing tree layout and has no built-in `theme`, `layout`, or `colorScheme` options.
- `src/view/MindMapView.ts` + `src/view/toolbar.ts` call `renderer.foldAll()` / `renderer.unfoldAll()` directly on Markmap's in-memory tree without updating `MindMapDoc` or saving to disk; clicking a fold circle inside SVG also mutates only Markmap's in-memory `INode.payload.fold`.

## Goals / Non-Goals

**Goals:**

- Support Markmap v1 `theme` (`classic` | `cards` | `minimal`), `layout` (`tree` | `two-sided` | `org-chart`), and `colorScheme` (`auto` | `light` | `dark`) with live Obsidian theme tracking for `auto`.
- Provide compact toolbar `<select>` controls for `theme` and `layout` that persist non-destructively to `markmap:` YAML frontmatter.
- Parse and round-trip `fold` and `foldAll` magic comments (`<!-- markmap: fold -->`, `<!-- markmap: foldAll -->`, `<!-- fold -->`, `<!-- fold all -->`, `<!-- fold recursively -->`) and persist interactive UI fold/unfold actions back to `.md`.
- Keep all existing editor behaviors working across every theme and layout: node selection, keyboard navigation, inline editing, drag-and-drop, clickable checkboxes, `[[WikiLink]]` navigation, split-pane sync, and undo/redo.

**Non-Goals:**

- Custom user-authored theme CSS builder or plugin-level global settings tab (configuration stays per-note in YAML frontmatter).
- Adding a separate `colorScheme` dropdown to the toolbar unless needed later (`colorScheme` is configured via frontmatter and defaults to `auto`).
- Persisting viewport pan/zoom coordinates in Markdown comments.

## Decisions

### 1. Rendering engine: Upgrade to Markmap v1 (`@markmap/view`)

- **Decision**: Replace `markmap-view@0.18` with `@markmap/view` (v1.x) in `package.json` and `src/view/renderer.ts`, removing legacy `markmap-view` (and `markmap-common` if unused after migration) so only one Markmap engine is bundled. Keep `markmap-lib` (or `@markmap/parse` if cleaner) for Markdown inline rendering and YAML frontmatter parsing.
- **Rationale**: `@markmap/view@1.x` natively implements all three themes (`classic`, `cards`, `minimal`), all three layouts (`tree`, `two-sided`, `org-chart`), and `colorScheme` (`light` / `dark`), matching https://markmap.js.org/docs/guide/themes-and-layouts with minimal custom code.
- **Alternative considered**: Implementing `cards`/`minimal` CSS and `two-sided`/`org-chart` D3 geometry on top of `markmap-view@0.18`. Rejected because custom layout geometry would duplicate Markmap v1 internals and require substantial maintenance.

### 2. Node fold representation and magic comment formats

- **Decision**: Replace `MindMapNode.folded: boolean` with `foldMode: "none" | "fold" | "foldAll"`.
  - **Parser** accepts canonical and shorthand forms (inline at end of heading/list line or on the immediately following comment line):
    - `"fold"`: `<!-- markmap: fold -->`, `<!-- fold -->`
    - `"foldAll"`: `<!-- markmap: foldAll -->`, `<!-- fold all -->`, `<!-- fold recursively -->`
  - **Serializer** always emits canonical Markmap comments: `<!-- markmap: fold -->` for `"fold"` and `<!-- markmap: foldAll -->` for `"foldAll"`.
  - **Renderer** maps `"fold"` → single-node collapse (`payload.fold = 1`) and `"foldAll"` → recursive collapse (`payload.fold = 2`, or collapsing node + collapsible descendants when building the render tree if v1 uses `fold: 1` per node).
- **Rationale**: Canonical output keeps Markdown clean and compatible with external Markmap tools, while permissive parsing handles files authored outside ObsMindMap.

### 3. Persisting UI fold/unfold actions through `MindMapView.commitMutation`

- **Decision**: Route all fold changes through `MindMapDoc`:
  - Clicking a fold circle in SVG notifies `MindMapView` via a renderer callback (`onToggleFold(nodeId, nextFolded)`), which calls `setNodeFold(doc, nodeId, nextFolded ? "fold" : "none")` and `commitMutation(nodeId, false, true)` (`skipRender = true`, matching `onToggleCheckbox` so Markmap's own collapse/expand animation is not interrupted by a second `setData` render; when expanding a `"foldAll"` node, `setNodeFold` first pushes `"foldAll"` onto each direct child that has children before clearing the parent to `"none"`, preserving nested collapse state).
  - Toolbar `Fold all` / `Unfold all` mutate `doc` via `foldAllNodes(doc)` (setting `foldMode = "fold"` on collapsible depth >= 1 nodes) / `unfoldAllNodes(doc)` (clearing `foldMode = "none"` across the tree) and call `commitMutation()`.
  - Notes using `markmap.initialExpandLevel` apply that depth on initial load while magic comments persist explicit collapses; `skipRender = true` on fold-circle clicks keeps an `initialExpandLevel`-collapsed node open during the session without snapping closed.
  - Guard `ArrowRight` in `resolveKeyboardIntent` (`src/view/interaction-logic.ts`) with `loc.node.foldMode === "none"` so keyboard selection never enters hidden children of a folded node.
- **Rationale**: Single source of truth in `MindMapDoc` guarantees split-pane sync, reload persistence, and undo/redo automatically without duplicating state synchronization logic.

### 4. Non-destructive `markmap` YAML frontmatter updater

- **Decision**: Add a small, pure helper `setFrontmatterMarkmapOption(doc, key, value)` in `src/document/ops.ts` (or `serializer.ts`) operating directly on `doc.frontmatter` lines:
  - Missing frontmatter → prepend `---\nmarkmap:\n  <key>: <value>\n---`.
  - Existing frontmatter without `markmap:` → append `markmap:\n  <key>: <value>` before closing `---`.
  - Inline `markmap: {}` or `markmap: true` → expand to block `markmap:\n  <key>: <value>`.
  - Existing `markmap:` block → replace existing `<indent><key>: ...` line in place or insert `<indent><key>: <value>` inside the block.
- **Rationale**: Avoids adding a YAML serialization dependency and preserves user comments, key ordering, and unrelated Obsidian frontmatter properties (`tags`, `aliases`, etc.).

### 5. Obsidian dark/light theme sync and toolbar controls

- **Decision**:
  - When `markmap.colorScheme` is `"auto"` or omitted, resolve effective scheme from `document.body.classList.contains("theme-dark") ? "dark" : "light"` and subscribe via `this.registerEvent(this.app.workspace.on("css-change", ...))` in `MindMapView.onOpen()` so Obsidian cleans up the listener automatically on view close.
  - Add two compact `<select>` controls to `CanvasToolbar` (`theme` and `layout`), updated via `toolbar.updateViewOptions(theme, layout)` whenever the document loads or changes.
- **Rationale**: Native `<select>` controls keep the toolbar minimal and accessible with zero extra UI library code.

## Risks / Trade-offs

- **[Risk] `@markmap/view` v1 DOM structure or node selectors differ from `0.18`** → Mitigation: Inspect `@markmap/view@1.1.2` types and DOM output first (Task 1.1) before updating `renderer.ts` and `interactions.ts`; adapt `data-node-id` stamping, selection highlight (`styles.css`), and fold-circle click interception to v1's actual DOM structure.
- **[Risk] Drag-and-drop drop-zone geometry in `two-sided` and `org-chart` layouts** → Mitigation: In `org-chart` (top-down), siblings are arranged horizontally rather than vertically; verify `interactions.ts` drop-zone calculation (`before` / `after` / `child`) handles horizontal sibling axes cleanly when `layout === "org-chart"`.
- **[Risk] Echo loop when saving fold comments triggers Obsidian's `setViewData`** → Mitigation: Reuse `MindMapView`'s existing `lastSavedMarkdown` echo-suppression guard so saves initiated by fold toggles do not cause redundant re-renders or viewport jumps.
- **[Risk] Frontmatter line-based editing edge cases (e.g., flow-style `markmap: { theme: cards }`)** → Mitigation: Cover empty, scalar (`markmap: true`), flow-object (`markmap: { ... }`), and block-mapping YAML forms in unit tests (`src/document/document.test.ts`).
