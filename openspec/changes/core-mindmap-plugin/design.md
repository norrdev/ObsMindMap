# Design

## Context

The repository is currently an empty Bun/TypeScript project (`package.json`, `tsconfig.json`, `index.ts`). See [proposal.md](./proposal.md) for motivation and scope, and the capability specs under `specs/` for behavioral contracts.

Obsidian plugins ship as a CommonJS `main.js` bundle alongside `manifest.json` and `styles.css`. Markmap (`markmap-lib` + `markmap-view`) renders Markdown into an interactive D3/SVG tree but provides no editing, drag-and-drop, clipboard, or write-back capabilities.

## Goals / Non-Goals

**Goals:**

- Keep standard Markmap `.md` files as the sole source of truth with zero proprietary metadata files.
- Reuse `markmap-lib` and `markmap-view` for full visual and frontmatter compatibility instead of reimplementing a tree layout engine.
- Provide a clean, testable Markdown document layer decoupled from Obsidian's DOM/API so core parsing, reparenting, normalization, and serialization are verified directly with `bun test`.
- Keep the bundle small and build fast with `bun build` targeting CommonJS (`external: ['obsidian']`).

**Non-Goals:**

- Multi-node selection, box selection, or collaborative editing.
- Automatic parent/child checkbox rollup.
- Mobile touch-gesture drag-and-drop or custom mobile toolbars.
- PNG/SVG export in v1.
- Full CommonMark/GFM block-level round-tripping for arbitrary multi-paragraph prose or complex tables inside a single node (unsupported raw lines between nodes are preserved as node body or kept intact where possible, not turned into a general-purpose Markdown editor).

## Architecture Overview

```text
+-----------------------------------------------------------------------+
| Obsidian Plugin (src/main.ts)                                         |
| - Registers MindMapView (TextFileView)                                |
| - Frontmatter auto-open watcher (with per-leaf Markdown opt-out)      |
| - Commands: Create new MindMap, Open as MindMap / Open as Markdown    |
+-----------------------------------+-----------------------------------+
                                    |
                                    v
+-----------------------------------------------------------------------+
| MindMapView (src/view/MindMapView.ts)                                 |
| - Owns TextFileView lifecycle (setViewData, getViewData, requestSave) |
| - Holds current MindMapDoc + Undo/Redo stack (serialized snapshots)   |
| - Coordinates MarkmapRenderer + InteractionController + Toolbar       |
+-----------------+---------------------------------+-------------------+
                  |                                 |
                  v                                 v
+-----------------------------------+ +---------------------------------+
| Document Layer (src/document/)    | | Visual & Interaction Layer      |
| - parser.ts: MD -> MindMapDoc     | | - renderer.ts: markmap-lib/view |
| - serializer.ts: MindMapDoc -> MD | |   + [[WikiLink]] click handling |
| - ops.ts: add, edit, delete,      | | - interactions.ts: selection,   |
|   move, toggleCheckbox, clipboard | |   keyboard, inline edit, DnD,   |
|   (pure functions, bun test)      | |   checkbox click, context menu  |
+-----------------------------------+ +---------------------------------+
```

## Decisions

### 1. Render with `markmap-view` + thin DOM/SVG interaction layer

- **Decision**: Use `markmap-lib` (`Transformer`) and `markmap-view` (`Markmap`) for layout, SVG rendering, zoom/pan, folding, and frontmatter options, and attach an interaction controller directly to the SVG container.
- **Rationale**: Gives 100% compatibility with Markmap themes, options (`colorFreezeLevel`, `initialExpandLevel`, `maxWidth`, `spacingHorizontal`, etc.), and inline Markdown rendering with minimal code.
- **Alternative considered**: Building a custom SVG/Canvas layout engine using `d3-flextree` directly. Rejected because replicating Markmap's styling, frontmatter options, and Markdown rendering adds large maintenance surface without solving a v1 need.

### 2. Custom lightweight hybrid Markdown parser/serializer (no `unified`/`remark` dependency)

- **Decision**: Implement a focused line-oriented parser and serializer in `src/document/` that handles YAML frontmatter (verbatim block), ATX headings (`#`–`######`), unordered/ordered list items with indentation hierarchy, task checkboxes (`- [ ]`/`- [x]`), `<!-- markmap: fold -->` comments, and continuation lines.
- **Rationale**: Markmap outlines have a narrow, well-defined line structure. A dedicated ~200-line parser/serializer preserves frontmatter and inline Markdown verbatim, tracks node `kind: 'heading' | 'list'` directly, and makes structural normalization rules (heading -> list on reparenting under list or adding checkbox) explicit and easy to unit test.
- **Alternative considered**: `remark-parse` + `remark-stringify`. Rejected because remark reformats inline Markdown, escapes characters unexpectedly, and adds significant bundle weight for a narrow outline structure.

### 3. Node identity mapping between `MindMapDoc` and `markmap-view`

- **Decision**: Assign each `MindMapNode` a stable runtime `id`. Rather than re-parsing serialized Markdown through `markmap-lib` blindly, inject/attach `nodeId` onto the `IPureNode` payload (or match by deterministic tree path during compilation from `MindMapDoc` -> `IPureNode`) and reflect `data-node-id` on rendered `<g class="markmap-node">` elements. Wrap `mm.renderData` so `stampNodeIds()` runs after every internal Markmap render (such as clicking a fold circle to reveal hidden children).
- **Rationale**: Guarantees 1-to-1 lookup from any SVG pointer event (click, double-click, checkbox click, drag start/drop target) to the exact `MindMapNode` in `MindMapDoc`, even when sibling nodes have identical text.
- **Alternative considered**: Matching nodes by text content or source line numbers. Rejected because duplicate labels break text matching and line numbers shift on every edit.

### 4. Use Obsidian `TextFileView` with per-leaf opt-out for auto-open

- **Decision**: Extend Obsidian's `TextFileView` for `MindMapView`. On `active-leaf-change` (or `file-open`), inspect `app.metadataCache.getFileCache(file)?.frontmatter` for the `markmap` key; if present and the leaf is not in a `Set<WorkspaceLeaf>` of leaves explicitly switched to Markdown, switch the leaf to `MindMapView`.
- **Rationale**: `TextFileView` automatically integrates with Obsidian's file save, external modification events, and split-pane synchronization. The per-leaf opt-out prevents the view from snapping back when the user clicks "Open as Markdown" (matching the proven Obsidian Kanban pattern).
- **Alternative considered**: Patching `MarkdownView` in place. Rejected because monkey-patching internal Obsidian view internals is brittle across Obsidian updates.

### 5. Snapshot-based Undo/Redo stack

- **Decision**: Store serialized Markdown strings (plus selected node path) in a bounded in-memory undo/redo stack (e.g., max 100 entries) inside `MindMapView`.
- **Rationale**: Mind map `.md` files are small (typically a few KB). Storing serialized snapshots eliminates inverse-operation bugs across complex mutations (drag-and-drop reparenting + heading-to-list normalization + clipboard paste).
- **Alternative considered**: Command pattern with per-operation inverse patches. Rejected as unnecessary complexity for small text documents.

### 6. Build pipeline with Bun

- **Decision**: Use `bun build` via a small `build.ts` script to bundle `src/main.ts` into CommonJS `main.js` with `obsidian` marked external, and `bun test` for unit tests.
- **Rationale**: Follows repository conventions (Bun-first) and avoids adding `esbuild` or `webpack` as separate dependencies.

## Risks / Trade-offs

- **Viewport jump on re-render** → Preserve the current D3 zoom transform (`svg.__zoom`) across visual edits instead of calling `mm.fit()` on every mutation; only call `fit()` on initial load or explicit toolbar click.
- **Full re-render jump on checkbox click** → Clicking an existing checkbox mutates the document, saves, and updates Markmap's in-memory `node.content` in place (`syncCheckboxState`) without calling `mm.setData()`, avoiding a full SVG re-render/transition.
- **D3 `dblclick.zoom` intercepting node inline edit** → Register the node `dblclick` listener in capture phase (`addEventListener("dblclick", ..., true)`) with `stopImmediatePropagation()` when targeting a `g.markmap-node` so double-clicking a topic opens inline editing before `d3-zoom` can zoom the canvas.
- **D3 zoom/pan conflicting with node drag-and-drop** → Call `event.stopPropagation()` on `pointerdown` over a draggable node (excluding collapse circles, links, and checkboxes) and activate drag only after a small pointer movement threshold (e.g., 5px) so normal clicks select and canvas drags still pan.
- **Obsidian `[[WikiLink]]` rendering inside `markmap-lib`** → `markmap-lib` does not natively resolve Obsidian wiki-links. Add a lightweight pre-transform or `markdown-it` inline rule that renders `[[Target|Alias]]` as `<a class="internal-link" data-href="Target">Alias</a>` and handle clicks via `app.workspace.openLinkText(...)`.
- **External Markdown edits with unsupported syntax** → Preserve YAML frontmatter verbatim and attach unrecognized non-empty lines as continuation content of the preceding node rather than dropping text.
- **Circular save loop in split-pane mode** → Track last written Markdown string in `MindMapView` and ignore redundant `setViewData` echoes matching the just-saved content.
