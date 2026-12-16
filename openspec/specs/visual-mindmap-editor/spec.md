# visual-mindmap-editor Specification

## Purpose

Delivers a FreeMind/XMind-inspired interactive visual mind map editor on top of Markmap rendering, supporting single-node selection, keyboard workflows, inline editing, drag-and-drop reorganization, clipboard operations, independent checkboxes, undo/redo, and canvas controls.

## Requirements

### Requirement: Render Markmap visuals and frontmatter options

The visual editor SHALL render the mind map using Markmap layout and styling, honoring standard Markmap frontmatter options (such as `theme`, `layout`, `colorScheme`, `colorFreezeLevel`, `initialExpandLevel`, `maxWidth`, `spacingHorizontal`, `spacingVertical`, `duration`, `color`, `pan`, and `zoom`).

#### Scenario: Rendering with Markmap frontmatter options

- **WHEN** a note defines Markmap options under the `markmap` YAML frontmatter key
- **THEN** the rendered mind map applies those options and updates when the frontmatter changes

#### Scenario: Applying Markmap themes and layouts

- **WHEN** a note specifies `theme` (`classic`, `cards`, or `minimal`) and/or `layout` (`tree`, `two-sided`, or `org-chart`) under `markmap` frontmatter
- **THEN** the mind map renders with the matching theme styling and layout geometry while keeping selection, inline editing, drag-and-drop, checkboxes, and `[[WikiLink]]` navigation functional

#### Scenario: Respecting colorScheme and Obsidian dark/light mode

- **WHEN** `markmap.colorScheme` is `auto` (or omitted), `light`, or `dark`
- **THEN** `light` and `dark` force the corresponding theme palette, while `auto` tracks Obsidian's active light/dark theme (`body.theme-dark`)

### Requirement: Single-node selection and keyboard navigation

The visual editor SHALL support selecting a single node at a time and navigating/editing the tree with FreeMind/XMind-style keyboard shortcuts on desktop.

#### Scenario: Selecting and navigating nodes

- **WHEN** a node is selected and the user presses arrow keys (`ArrowLeft`, `ArrowRight`, `ArrowUp`, `ArrowDown`)
- **THEN** selection moves to the parent, first visible child, previous sibling, or next sibling respectively

#### Scenario: Creating and deleting nodes via keyboard

- **WHEN** a node is selected and the user presses `Tab` (or `Insert`), `Enter`, or `Delete`/`Backspace`
- **THEN** `Tab`/`Insert` creates a new child node and enters inline edit mode; `Enter` creates a new sibling node after the selected node and enters inline edit mode; `Delete`/`Backspace` removes the selected node and its subtree (except the root node) and selects an adjacent/parent node

### Requirement: Inline text editing

The visual editor SHALL allow editing the raw Markdown text of any selected node inline without leaving the visual canvas.

#### Scenario: Editing a node inline

- **WHEN** the user double-clicks a node or presses `F2` on a selected node
- **THEN** an inline text input appears over the node without triggering canvas zoom, pre-filled with the node's raw Markdown text; pressing `Enter` commits the change to the document and re-renders the map, while pressing `Escape` cancels without modifying the document

### Requirement: Drag-and-drop branch reorganization

The visual editor SHALL allow dragging a node (along with its entire subtree) using pointer drag-and-drop and dropping it before a target node, after a target node, or as a child of a target node.

#### Scenario: Reordering or reparenting via drag-and-drop

- **WHEN** the user drags a non-root node onto another node
- **THEN** a visual drop indicator shows whether the drop will insert before, after, or as a child of the target; releasing the pointer moves the node and its subtree to that position and saves the updated Markdown

#### Scenario: Preventing invalid self-descendant drops

- **WHEN** the user drags a node onto itself or any of its own descendants
- **THEN** the drop target is rejected and releasing the pointer leaves the tree unchanged

### Requirement: Clipboard copy, cut, and paste

The visual editor SHALL support `Cmd/Ctrl+C`, `Cmd/Ctrl+X`, and `Cmd/Ctrl+V` on the selected node using Markdown text on the system clipboard.

#### Scenario: Copying and pasting a branch

- **WHEN** the user presses `Cmd/Ctrl+C` on a selected node, selects another node, and presses `Cmd/Ctrl+V`
- **THEN** the copied node and its subtree are inserted as a child of the target node and persisted to the `.md` file

#### Scenario: Cutting a branch

- **WHEN** the user presses `Cmd/Ctrl+X` on a non-root selected node
- **THEN** the node's subtree is copied to the clipboard as Markdown and removed from the tree

#### Scenario: Pasting external Markdown or plain text

- **WHEN** the user presses `Cmd/Ctrl+V` with plain text or a Markdown list on the clipboard
- **THEN** the pasted content is parsed into child node(s) under the selected node

### Requirement: Interactive independent task checkboxes

The visual editor SHALL render Markdown task checkboxes (`- [ ]` / `- [x]`) as clickable checkboxes inside nodes and allow toggling checkbox presence on a node.

#### Scenario: Toggling a checkbox by clicking

- **WHEN** the user clicks a checkbox inside a mind map node
- **THEN** that node's checkbox state toggles independently in place between unchecked (`- [ ]`) and checked (`- [x]`) in the underlying `.md` file without altering parent or child checkbox states and without re-animating or shifting the mind map layout

#### Scenario: Adding or removing a checkbox on a node

- **WHEN** the user triggers the toggle-checkbox shortcut (`Cmd/Ctrl+Enter`) or context menu action on a selected node
- **THEN** a node without a checkbox gains an unchecked `- [ ]` checkbox, and a node with a checkbox either toggles its state or removes the checkbox via the dedicated menu action

### Requirement: Undo and redo history

The visual editor SHALL maintain an undo/redo stack for visual editing operations within the active view session.

#### Scenario: Undoing and redoing an edit

- **WHEN** the user performs an edit (text change, add, delete, drag-and-drop, paste, or checkbox toggle) and presses `Cmd/Ctrl+Z`, then `Cmd/Ctrl+Shift+Z` (or `Cmd/Ctrl+Y`)
- **THEN** the document reverts to the prior state on undo and reapplies the edit on redo, persisting each change to the `.md` file

### Requirement: Minimal canvas toolbar

The visual editor SHALL display a compact toolbar providing essential canvas controls, including theme and layout switchers.

#### Scenario: Using toolbar controls

- **WHEN** the user clicks `Fit to view`, `Zoom in (+)`, `Zoom out (-)`, `Fold all`, `Unfold all`, `Undo`, or `Redo` in the toolbar
- **THEN** the canvas executes the corresponding viewport, fold, or history action immediately

#### Scenario: Switching theme or layout from the toolbar

- **WHEN** the user selects a different theme (`classic`, `cards`, `minimal`) or layout (`tree`, `two-sided`, `org-chart`) in the canvas toolbar
- **THEN** the mind map re-renders immediately with the chosen setting, persists `markmap.theme` or `markmap.layout` to the `.md` file's YAML frontmatter, and records an undoable history entry

### Requirement: Persist tree fold state via magic comments

The visual editor SHALL synchronize interactive node collapse and expand actions back to the underlying Markdown document using Markmap magic comments (`<!-- markmap: fold -->` and `<!-- markmap: foldAll -->`).

#### Scenario: Toggling a single node's fold indicator

- **WHEN** the user clicks a node's fold circle in the mind map to collapse or expand that branch
- **THEN** the node's fold state updates in the document, persists `<!-- markmap: fold -->` (or removes it on expand) in the `.md` file, records an undoable history entry, and preserves the current viewport transform

#### Scenario: Folding or unfolding all branches from the toolbar

- **WHEN** the user clicks `Fold all` or `Unfold all` in the canvas toolbar
- **THEN** the fold states of collapsible branches are updated in the document and persisted to the `.md` file so reopening the note or viewing it in a split pane reflects the collapsed/expanded state

#### Scenario: Rendering recursive foldAll nodes

- **WHEN** a note contains a node annotated with `<!-- markmap: foldAll -->` (or `<!-- fold all -->` / `<!-- fold recursively -->`)
- **THEN** the visual editor renders that node and all of its collapsible descendants in the collapsed state; expanding the node reveals its direct children while keeping collapsible descendants collapsed and persisted in the `.md` file
