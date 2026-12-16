# Spec Delta

## ADDED Requirements

### Requirement: Touch-friendly mobile node editing

The visual editor SHALL provide touch-accessible node editing controls on mobile devices without requiring a hardware keyboard or desktop right-click.

#### Scenario: Using the mobile selection action bar

- **WHEN** a node is selected on a mobile device
- **THEN** a compact action bar displays quick controls for `+ Child`, `+ Sibling` (omitted for the root node), `Edit`, and a `...` overflow button that opens Obsidian's native node action menu, and tapping empty canvas background deselects the node and hides the bar

#### Scenario: Opening the node menu via touch long-press

- **WHEN** the user presses and holds a node on a touchscreen without dragging past the movement threshold
- **THEN** Obsidian's native node action menu opens at the touch position with actions for adding, editing, toggling/removing checkboxes, copying, cutting, pasting as child, and deleting the node

#### Scenario: Panning and pinch-zooming from a node on touchscreens

- **WHEN** the user drags with one finger or pinches with two fingers starting on any node on a touchscreen
- **THEN** the canvas pans or zooms smoothly without initiating node drag-and-drop or opening the long-press menu

## MODIFIED Requirements

### Requirement: Inline text editing

The visual editor SHALL allow editing the raw Markdown text of any selected node inline without leaving the visual canvas, keeping the editor visible above the virtual keyboard on mobile devices.

#### Scenario: Editing a node inline

- **WHEN** the user double-clicks a node or presses `F2` on a selected node
- **THEN** an inline text input appears over the node without triggering canvas zoom, pre-filled with the node's raw Markdown text; pressing `Enter` commits the change to the document and re-renders the map, while pressing `Escape` cancels without modifying the document

#### Scenario: Editing a node inline on mobile

- **WHEN** the user starts inline editing on a mobile device (via the selection action bar `Edit` button, node menu `Edit`, or after adding a new node)
- **THEN** the inline editor anchors at the top of the view container above the on-screen keyboard with explicit `Done` and `Cancel` buttons so the user can commit or discard edits without hardware keys

### Requirement: Drag-and-drop branch reorganization

The visual editor SHALL allow dragging a node (along with its entire subtree) using non-touch pointer drag-and-drop and dropping it before a target node, after a target node, or as a child of a target node.

#### Scenario: Reordering or reparenting via drag-and-drop

- **WHEN** the user drags a non-root node onto another node with a mouse or pen pointer
- **THEN** a visual drop indicator shows whether the drop will insert before, after, or as a child of the target; releasing the pointer moves the node and its subtree to that position and saves the updated Markdown

#### Scenario: Preventing invalid self-descendant drops

- **WHEN** the user drags a node onto itself or any of its own descendants
- **THEN** the drop target is rejected and releasing the pointer leaves the tree unchanged

#### Scenario: Cleaning up drag state on pointer cancellation

- **WHEN** an active pointer drag is interrupted by a `pointercancel` event
- **THEN** the drag ghost and drop indicator are cleared without mutating the tree

### Requirement: Minimal canvas toolbar

The visual editor SHALL display a compact toolbar providing essential canvas controls, including theme and layout switchers, adapting its layout and tap targets for mobile viewports.

#### Scenario: Using toolbar controls

- **WHEN** the user clicks `Fit to view`, `Zoom in (+)`, `Zoom out (-)`, `Fold all`, `Unfold all`, `Undo`, or `Redo` in the toolbar
- **THEN** the canvas executes the corresponding viewport, fold, or history action immediately

#### Scenario: Switching theme or layout from the toolbar

- **WHEN** the user selects a different theme (`classic`, `cards`, `minimal`) or layout (`tree`, `two-sided`, `org-chart`) in the canvas toolbar
- **THEN** the mind map re-renders immediately with the chosen setting, persists `markmap.theme` or `markmap.layout` to the `.md` file's YAML frontmatter, and records an undoable history entry

#### Scenario: Rendering the toolbar on mobile screens

- **WHEN** the MindMap view is rendered on a mobile viewport
- **THEN** the toolbar stays within the horizontal viewport bounds with horizontal scrolling if needed, uses touch-friendly control sizing, and respects bottom safe-area insets
