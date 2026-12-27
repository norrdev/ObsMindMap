# ObsMindMap

Obsidian plugin (desktop and mobile) for viewing, creating, and visually editing [Markmap](https://markmap.js.org/) mind maps stored as standard `.md` notes.

![ObsMindMap screenshot](docs/screenshot.jpg)

## Usage

- Add a `markmap` key to a note's YAML frontmatter to open it automatically in MindMap view:

```yaml
---
markmap:
  theme: classic # classic | cards | minimal
  layout: tree # tree | two-sided | org-chart
  colorScheme: auto # auto | light | dark (auto follows Obsidian's theme)
  colorFreezeLevel: 2
---
```

- Switch themes (`classic`, `cards`, `minimal`) and layouts (`tree`, `two-sided`, `org-chart`) directly from the canvas toolbar; selections are saved back to `markmap:` frontmatter without touching other frontmatter keys.
- Use the **Create new MindMap** command (ribbon icon or folder context menu) to create a new mind map note.
- Switch between MindMap and raw Markdown at any time via the view header button or **Open as MindMap** / **Open as Markdown** commands.
- Split-pane Markdown and MindMap views stay in sync automatically.

## Tree Fold Persistence (Magic Comments)

Interactive collapse and expand actions (clicking a node's fold circle, `Cmd/Ctrl+Click` to fold/expand recursively, or `Fold` / `Unfold` in the toolbar) persist directly to the `.md` file using Markmap magic comments:

- `<!-- markmap: fold -->` (also parses `<!-- fold -->`) — collapses a single branch.
- `<!-- markmap: foldAll -->` (also parses `<!-- fold all -->` / `<!-- fold recursively -->`) — collapses a branch and all nested sub-branches recursively.

## Relationships

Arrows between topics are ordinary links to Obsidian block IDs, so they also work in the Markdown view:

```markdown
- [Ideas](#^k3f9a2)
  - T-shirts
    - Own prints ^k3f9a2
```

Further arrows from the same topic are added after its name as `[→](#^id)` and are not shown as text on the map.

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
| Add relationship (arrow)        | Right-click a topic, then click the target           |
| Remove relationship             | Click the arrow, then `Delete` or `Backspace`        |
| Collapse / expand branch        | Click fold circle (`Cmd/Ctrl+Click` for recursive)   |

On **mobile**, tap any node to select it and show the quick action bar (`+ Child`, `+ Sibling`, `Edit`, `...`), long-press a node for the full action menu (including `Cut` / `Paste as child`), tap empty canvas to deselect, and drag/pinch anywhere to pan and zoom.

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
