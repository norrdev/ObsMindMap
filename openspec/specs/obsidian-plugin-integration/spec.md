# obsidian-plugin-integration Specification

## Purpose

Integrates the Markmap mind map view into Obsidian's workspace, handling frontmatter-based auto-opening, view switching, split-pane synchronization, new mind map creation, and internal wiki-link navigation.

## Requirements

### Requirement: Auto-open Markmap notes in MindMap view

The plugin SHALL detect `.md` files whose YAML frontmatter contains a `markmap` key and automatically open them in the MindMap view instead of the default Markdown view.

#### Scenario: Opening a note with markmap frontmatter

- **WHEN** the user opens a `.md` file whose YAML frontmatter defines a `markmap` key (e.g., `markmap: {}`, `markmap: true`, or a mapping of Markmap options)
- **THEN** the workspace leaf displays the file in the MindMap view

#### Scenario: Opening a regular Markdown note

- **WHEN** the user opens a `.md` file without a `markmap` key in its YAML frontmatter
- **THEN** the workspace leaf opens normally in Obsidian's default Markdown view

### Requirement: Switch between MindMap and Markdown views

The plugin SHALL allow the user to toggle any open `.md` file between the MindMap view and the standard Markdown view via a view header action and a command palette command.

#### Scenario: Switching from MindMap view to Markdown view

- **WHEN** the user triggers the "Open as Markdown" header action or command while viewing a note in MindMap view
- **THEN** the same leaf switches to Obsidian's Markdown view without automatically snapping back to MindMap view for that leaf session

#### Scenario: Switching any Markdown note to MindMap view

- **WHEN** the user triggers the "Open as MindMap" action or command on an open `.md` note
- **THEN** the leaf switches to the MindMap view and renders the note's Markdown content as a mind map

### Requirement: Synchronize edits across split panes

The plugin SHALL keep the MindMap view and any other open view of the same `.md` file synchronized through Obsidian's underlying file state.

#### Scenario: Editing Markdown in a split pane updates the MindMap view

- **WHEN** a note is open in both Markdown view and MindMap view side by side and the user modifies the Markdown text
- **THEN** the MindMap view re-renders to reflect the updated file content while preserving the current viewport transform when possible

#### Scenario: Editing in MindMap view updates the Markdown split pane

- **WHEN** the user makes a visual edit in the MindMap view while the same file is open in a Markdown pane
- **THEN** the file is saved and the Markdown pane reflects the updated Markdown text

### Requirement: Create a new mind map from scratch

The plugin SHALL provide a command (and ribbon/folder action) to create a new mind map `.md` file and immediately open it in the MindMap view.

#### Scenario: Creating a new mind map via command

- **WHEN** the user runs the "Create new MindMap" command
- **THEN** the plugin creates a new `.md` file in the active folder (or vault root) initialized with `markmap` YAML frontmatter, an H1 root heading, and an initial bullet list item, and opens it directly in the MindMap view

### Requirement: Navigate Obsidian wiki-links from mind map nodes

The plugin SHALL render Obsidian `[[WikiLink]]` references inside mind map nodes as interactive links that open the target note in Obsidian.

#### Scenario: Clicking a wiki-link in a node

- **WHEN** the user clicks a `[[Target Note]]` or `[[Target Note|Alias]]` link inside a mind map node
- **THEN** Obsidian navigates to the linked note (respecting modifier keys such as `Cmd/Ctrl+Click` to open in a new tab) without triggering inline node editing
