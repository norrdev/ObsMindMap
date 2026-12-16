# Proposal

## Why

ObsMindMap currently uses `markmap-view@0.18` with only the classic single-direction tree layout and does not persist interactive collapse/expand changes back to Markdown. Supporting Markmap v1 themes and layouts (`classic`, `cards`, `minimal` × `tree`, `two-sided`, `org-chart`, plus `colorScheme`) and persisting tree fold state via Markmap magic comments (`<!-- markmap: fold -->`, `<!-- markmap: foldAll -->`) gives users full visual flexibility and durable tree state across reloads and split-pane edits.

## What Changes

- Support Markmap themes (`classic`, `cards`, `minimal`), layouts (`tree`, `two-sided`, `org-chart`), and color schemes (`auto`, `light`, `dark`, with `auto` following Obsidian's active theme) via YAML frontmatter (`markmap.theme`, `markmap.layout`, `markmap.colorScheme`).
- Add compact theme and layout switchers to the canvas toolbar that update the live view and persist the selected values into the note's `markmap` YAML frontmatter without disturbing other frontmatter keys.
- Extend the Markdown document parser and serializer to support both single-node and recursive fold magic comments (`<!-- markmap: fold -->`, `<!-- markmap: foldAll -->`, and Markmap shorthand forms `<!-- fold -->`, `<!-- fold all -->`, `<!-- fold recursively -->`) as well as targeted frontmatter option updates.
- Persist interactive fold/unfold actions from the canvas (clicking a node's fold toggle, `Fold all`, `Unfold all`) back to the underlying `.md` file using magic comments, with full undo/redo support.

## Capabilities

### New Capabilities

_(none — all changes extend existing capabilities)_

### Modified Capabilities

- `markmap-markdown-document`: Support parsing and serializing recursive fold magic comments (`foldAll` / shorthand fold comments) and updating `markmap` YAML frontmatter keys (`theme`, `layout`, `colorScheme`) non-destructively.
- `visual-mindmap-editor`: Render Markmap themes, layouts, and color schemes from frontmatter; add toolbar switchers for theme and layout; persist interactive fold/unfold changes back to the `.md` file via magic comments.

## Impact

- **Dependencies**: Evaluate/upgrade rendering engine to Markmap v1 (`@markmap/view` + `@markmap/parse` / `@markmap/render`) or provide full native support for `theme`, `layout`, and `colorScheme` while preserving existing DOM hooks (`data-node-id`, checkboxes, `[[WikiLink]]` click handling, drag-and-drop, inline editing).
- **Document layer**: `src/document/types.ts`, `src/document/parser.ts`, `src/document/serializer.ts`, `src/document/ops.ts`, and `src/document/document.test.ts`.
- **View layer**: `src/view/renderer.ts`, `src/view/toolbar.ts`, `src/view/MindMapView.ts`, `src/view/interactions.ts`, `src/view/renderer.test.ts`, and `styles.css`.
