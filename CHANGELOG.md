# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [Unreleased]

### Added

- Obsidian desktop plugin scaffold (`manifest.json`, `styles.css`, Bun CJS build to `main.js`).
- Automatic opening of `.md` notes containing a `markmap` YAML frontmatter key in a dedicated MindMap view, with one-click switching between MindMap and Markdown views and split-pane synchronization.
- Commands, ribbon button, and folder context menu actions to create new Markmap mind maps from scratch (`markmap` frontmatter, H1 root, and bullet list) or open existing notes as mind maps.
- Hybrid Markmap Markdown parser and serializer preserving YAML frontmatter, headings (`#`–`######`), ordered/unordered lists, task checkboxes (`- [ ]` / `- [x]`), fenced code blocks, and `<!-- markmap: fold -->` markers, with automatic heading-to-list normalization on reparenting or checkbox conversion.
- Interactive visual mind map editor built on `markmap-lib` and `markmap-view` with single-node selection, FreeMind/XMind-style keyboard navigation (`Arrow` keys, `Tab`/`Insert`, `Enter`, `F2`, `Delete`/`Backspace`, `Cmd/Ctrl+Enter`, `Cmd/Ctrl+Z`/`Shift+Z`), inline text editing, and context menu.
- Pointer drag-and-drop reorganization (drop before, after, or as child) with cycle prevention.
- Markdown clipboard copy, cut, and paste (`Cmd/Ctrl+C`, `Cmd/Ctrl+X`, `Cmd/Ctrl+V`) for subtrees and external Markdown/text.
- Interactive independent task checkboxes and clickable Obsidian `[[WikiLink]]` navigation inside mind map nodes.
- Compact canvas toolbar (`Undo`, `Redo`, `Fit`, `+`, `-`, `Fold`, `Unfold`) backed by a snapshot undo/redo history stack.

[Unreleased]: https://github.com/norrdev/ObsMindMap
