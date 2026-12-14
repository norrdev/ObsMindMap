# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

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