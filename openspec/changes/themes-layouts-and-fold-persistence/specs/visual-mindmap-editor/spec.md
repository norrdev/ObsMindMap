# Spec Delta

## ADDED Requirements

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

## MODIFIED Requirements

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

### Requirement: Minimal canvas toolbar

The visual editor SHALL display a compact toolbar providing essential canvas controls, including theme and layout switchers.

#### Scenario: Using toolbar controls

- **WHEN** the user clicks `Fit to view`, `Zoom in (+)`, `Zoom out (-)`, `Fold all`, `Unfold all`, `Undo`, or `Redo` in the toolbar
- **THEN** the canvas executes the corresponding viewport, fold, or history action immediately

#### Scenario: Switching theme or layout from the toolbar

- **WHEN** the user selects a different theme (`classic`, `cards`, `minimal`) or layout (`tree`, `two-sided`, `org-chart`) in the canvas toolbar
- **THEN** the mind map re-renders immediately with the chosen setting, persists `markmap.theme` or `markmap.layout` to the `.md` file's YAML frontmatter, and records an undoable history entry
