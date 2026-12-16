# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [0.3.0] - 2026-12-16

### Added

- **Obsidian Mobile Support** (`manifest.json`, `src/view/interactions.ts`, `src/view/interaction-logic.ts`, `src/view/MindMapView.ts`, `src/view/interactions.test.ts`, `README.md`): Enabled loading on Obsidian Mobile (`isDesktopOnly: false`), added a floating selection action bar (`+ Child`, `+ Sibling`, `Edit`, `...`) with empty-canvas tap deselection, and added single-finger touch long-press to open Obsidian's native node menu.
- **Mobile Inline Editor & Responsive Toolbar** (`src/view/interactions.ts`, `styles.css`): Pinned the mobile inline node editor to the top of the view above the on-screen keyboard with `16px` font size and explicit `Done` / `Cancel` controls, and added `.is-mobile` horizontal-scroll toolbar styling with `>= 36px` tap targets and bottom safe-area insets.

### Changed

- **Touch Gesture Separation & Pointer Cleanup** (`src/view/interactions.ts`, `src/view/interaction-logic.ts`): Scoped pointer drag-and-drop to mouse/pen pointers so single-finger pan and two-finger pinch-zoom pass cleanly to `d3-zoom` even when starting on a node, and added `pointercancel` drag cleanup.

## [0.2.0] - 2026-12-15

### Added

- **Markmap v1 Themes, Layouts & Color Schemes** (`src/view/renderer.ts`, `src/view/renderer.test.ts`, `styles.css`): Upgraded rendering to `@markmap/view` v1 with support for `theme` (`classic`, `cards`, `minimal`), `layout` (`tree`, `two-sided`, `org-chart`), and `colorScheme` (`auto`, `light`, `dark`, syncing `auto` with Obsidian's active dark/light mode via `css-change`).
- **Toolbar Theme & Layout Switchers** (`src/view/toolbar.ts`, `src/view/MindMapView.ts`, `src/document/ops.ts`): Added compact `Theme` and `Layout` dropdowns in the canvas toolbar that live-update the view and non-destructively persist `markmap.theme` and `markmap.layout` into YAML frontmatter with undo/redo support.
- **Persistent Fold Magic Comments** (`src/document/types.ts`, `src/document/parser.ts`, `src/document/serializer.ts`, `src/document/ops.ts`, `src/document/document.test.ts`, `src/view/MindMapView.ts`): Added `foldMode` (`none` / `fold` / `foldAll`) supporting `<!-- markmap: fold -->`, `<!-- markmap: foldAll -->`, and shorthand (`<!-- fold -->`, `<!-- fold all -->`, `<!-- fold recursively -->`), and persisted interactive fold-circle clicks plus `Fold all` / `Unfold all` back to `.md`.

### Changed

- **Layout-Aware Drag-and-Drop & Hit-Testing** (`src/view/interactions.ts`, `src/view/interaction-logic.ts`, `src/view/interactions.test.ts`): Adapted drag-and-drop drop zones for horizontal siblings in `org-chart` layout, switched hit-testing and inline editor placement to `@markmap/view` v1 `hitAt`/`screenRect`, and removed legacy `markmap-view`, `markmap-lib`, and `markmap-common` dependencies.

### Fixed

- **Folded Keyboard Navigation** (`src/view/interaction-logic.ts`, `src/view/interactions.test.ts`): Prevented `ArrowRight` from descending into hidden children of collapsed branches.

## [0.1.0] - 2026-12-14

### Added

- Obsidian desktop plugin scaffold (`manifest.json`, `styles.css`, Bun CJS build to `main.js`).
- Automatic opening of `.md` notes containing a `markmap` YAML frontmatter key in a dedicated MindMap view, with header actions (`Open as MindMap` / `Open as Markdown`), commands, and split-pane synchronization.
- Commands, ribbon button, and folder context menu actions to create new Markmap mind maps from scratch (`markmap` frontmatter, H1 root, and bullet list) or open existing notes as mind maps.
- Hybrid Markmap Markdown parser and serializer preserving YAML frontmatter, headings (`#`–`######`), ordered/unordered lists, task checkboxes (`- [ ]` / `- [x]`), fenced code blocks, and `<!-- markmap: fold -->` markers, with automatic heading-to-list normalization on reparenting or checkbox conversion.
- Interactive visual mind map editor built on `markmap-lib` and `markmap-view` with single-node selection, FreeMind/XMind-style keyboard navigation (`Arrow` keys, `Tab`/`Insert`, `Enter`, `F2`, `Delete`/`Backspace`, `Cmd/Ctrl+Enter`, `Cmd/Ctrl+Z`/`Shift+Z`), inline text editing, and context menu.
- Pointer drag-and-drop reorganization (drop before, after, or as child) with cycle prevention.
- Markdown clipboard copy, cut, and paste (`Cmd/Ctrl+C`, `Cmd/Ctrl+X`, `Cmd/Ctrl+V`) for subtrees and external Markdown/text.
- Interactive independent task checkboxes and clickable Obsidian `[[WikiLink]]` navigation inside mind map nodes.
- Compact canvas toolbar (`Undo`, `Redo`, `Fit`, `+`, `-`, `Fold`, `Unfold`) backed by a snapshot undo/redo history stack.
- VS Code workspace configuration (`.vscode/`) for `bun fmt`, `bun lint`, and `bun check`.

### Changed

- Replaced the standalone `build.ts` script with a direct `bun build` command in `package.json`.

### Fixed

- Toggling existing checkboxes in place without re-animating or shifting the mind map layout.
- Double-clicking a topic opens inline editing in capture phase instead of triggering D3 canvas zoom.
- Auto-sizing and viewport-clamping the inline editor for long topics, and preventing accidental blur-commit on `cancelInlineEdit()`.
- Re-stamping `data-node-id` after expanding folded branches, preserving leading fenced code blocks, promoting edited virtual roots to H1, maintaining valid heading/list order in hybrid notes, avoiding double-escaping HTML entities in `[[WikiLink]]`, and cleaning up injected header actions on plugin unload.
