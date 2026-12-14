# Proposal

## Why

Obsidian users who organize notes as Markmap mind maps can currently only edit them as raw Markdown text; Markmap itself is a read-only renderer. This plugin brings FreeMind/XMind-style visual mind map creation and editing directly into Obsidian while keeping standard Markmap-compatible `.md` files as the single source of truth.

## What Changes

- Add an Obsidian desktop plugin scaffold (Bun-bundled `main.js`, `manifest.json`, `styles.css`) targeting standard `.md` files identified by a `markmap` key in YAML frontmatter.
- Auto-open `.md` notes containing `markmap` frontmatter in a custom MindMap `TextFileView`, with one-click switching between MindMap and raw Markdown views, split-pane live sync, a command to create a new mind map from scratch, and clickable `[[WikiLink]]` navigation.
- Implement a hybrid Markdown AST parser and serializer that preserves existing headings, lists, checkboxes, YAML frontmatter, and `<!-- markmap: fold -->` markers on read/edit, while creating new maps with `markmap` frontmatter, an H1 root heading, and nested `-` bullet lists.
- Build an interactive visual editor layer on top of `markmap-lib` and `markmap-view` supporting single-node selection, keyboard navigation (`Tab`, `Enter`, `F2`, `Delete`, arrow keys, `Cmd/Ctrl+Z`/`Shift+Z`), inline text editing, pointer drag-and-drop reparenting/reordering (before/after/child), Markdown clipboard copy/cut/paste, independent clickable task checkboxes (`- [ ]`/`- [x]`), and a minimal canvas toolbar.
- Explicitly out of scope for v1: multi-node selection, automatic parent/child checkbox rollup, mobile touch drag-and-drop, and PNG/SVG export.

## Capabilities

### New Capabilities

- `obsidian-plugin-integration`: Obsidian plugin registration, `markmap` frontmatter detection, auto-opening `.md` files in MindMap view, MindMap/Markdown view switching and split-pane synchronization, creating new mind maps from scratch, and `[[WikiLink]]` resolution.
- `markmap-markdown-document`: Hybrid Markdown-to-tree parser and tree-to-Markdown serializer supporting Markmap headings, lists, checkboxes, YAML frontmatter, fold comments, structural normalization on reparenting/checkbox conversion, and new-document scaffolding.
- `visual-mindmap-editor`: Markmap SVG rendering with an interactive overlay for single-node selection, FreeMind/XMind keyboard navigation, inline node editing, pointer drag-and-drop, Markdown clipboard copy/cut/paste, independent interactive checkboxes, undo/redo, and a minimal toolbar.

### Modified Capabilities

## Impact

- **Dependencies**: Adds `obsidian` (types/external), `markmap-lib`, `markmap-view`, `markmap-common` (and any minimal parser dependency if needed).
- **Build & Tooling**: Configures Bun build (`bun build`) to emit Obsidian's CJS `main.js` bundle plus `manifest.json` and `styles.css`, and `bun test` for unit testing the Markdown document layer and tree operations.
- **Vault Files**: Operates strictly on standard `.md` files in the user's Obsidian vault; no proprietary file format or sidecar database is introduced.
