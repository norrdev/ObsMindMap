# ObsMindMap

Desktop Obsidian plugin for viewing, creating, and visually editing [Markmap](https://markmap.js.org/) mind maps stored as standard `.md` notes.

## Usage

- Add a `markmap` key to a note's YAML frontmatter to open it automatically in MindMap view:

```yaml
---
markmap:
  colorFreezeLevel: 2
---
```

- Use the **Create new MindMap** command (ribbon icon or folder context menu) to create a new mind map note.
- Switch between MindMap and raw Markdown at any time via the view header button or **Open as MindMap** / **Open as Markdown** commands.
- Split-pane Markdown and MindMap views stay in sync automatically.

## Visual Editor Controls

| Action                          | Shortcut / Gesture                                   |
| ------------------------------- | ---------------------------------------------------- |
| Select parent / child / sibling | `ArrowLeft` / `ArrowRight` / `ArrowUp` / `ArrowDown` |
| Edit node inline                | `F2` or double-click (`Enter` saves, `Esc` cancels)  |
| Add child node                  | `Tab` or `Insert`                                    |
| Add sibling node                | `Enter`                                              |
| Delete node and subtree         | `Delete` or `Backspace`                              |
| Toggle / add task checkbox      | Click checkbox or `Cmd/Ctrl+Enter`                   |
| Reorder / reparent branch       | Drag node onto target (before, child, after)         |
| Copy / Cut / Paste (Markdown)   | `Cmd/Ctrl+C` / `Cmd/Ctrl+X` / `Cmd/Ctrl+V`           |
| Undo / Redo                     | `Cmd/Ctrl+Z` / `Cmd/Ctrl+Shift+Z` (`Cmd/Ctrl+Y`)     |
| Open `[[WikiLink]]`             | Click link (`Cmd/Ctrl+Click` for new tab)            |

## Installation

1. Build the plugin (`bun run build`) or download `main.js`, `manifest.json`, and `styles.css`.
2. Copy those three files into `<vault>/.obsidian/plugins/obsmindmap/`.
3. Enable **ObsMindMap** in Obsidian Settings -> Community plugins.

## Development

```bash
bun install
bun run build
bun test
bun check
bun lint src
```
