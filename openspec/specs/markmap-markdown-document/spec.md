# markmap-markdown-document Specification

## Purpose

Provides lossless-as-possible hybrid Markdown parsing, tree manipulation, and serialization for Markmap-compatible `.md` documents so visual edits produce clean, valid Markmap Markdown.

## Requirements

### Requirement: Parse Markmap Markdown into an editable node tree

The document layer SHALL parse standard Markmap Markdown containing YAML frontmatter, headings (`#` through `######`), unordered lists (`-`, `*`, `+`), ordered lists (`1.`), task checkboxes (`- [ ]` / `- [x]`), and `<!-- markmap: fold -->` markers into a structured node tree.

#### Scenario: Parsing a hybrid headings-and-lists document

- **WHEN** a `.md` file contains YAML frontmatter, `#`–`###` headings, nested `-` bullet items, task checkboxes, and `<!-- markmap: fold -->` comments
- **THEN** the parser produces a tree that preserves each node's kind (`heading` or `list`), depth/parent-child hierarchy, raw Markdown text, checkbox state (`checked`, `unchecked`, or `none`), fold state, and verbatim YAML frontmatter

#### Scenario: Parsing a file with multiple top-level items or no H1

- **WHEN** a `.md` file has multiple top-level headings or starts directly with a list
- **THEN** the parser attaches them under a virtual document root so the entire file can be viewed and edited without losing content

### Requirement: Serialize the node tree back to valid Markmap Markdown

The document layer SHALL serialize the node tree back to Markdown while preserving YAML frontmatter verbatim, maintaining original node kinds (`heading` vs `list`) where structurally valid, and preserving inline Markdown syntax (links, formatting, inline code).

#### Scenario: Round-tripping an unmodified document

- **WHEN** a supported hybrid Markmap document is parsed and serialized without structural mutations
- **THEN** its YAML frontmatter, heading levels, list nesting, checkbox markers, fold comments, and node text are preserved

#### Scenario: Creating a new mind map document template

- **WHEN** a new mind map document is initialized from scratch with a title
- **THEN** the serialized output contains YAML frontmatter with a `markmap` key, a single `# <Title>` heading, and child nodes serialized as `- ` bullet list items

### Requirement: Normalize node kinds when structural rules require it

The document layer SHALL automatically convert heading nodes to list items when an edit places them in a position or state that Markdown does not support for headings.

#### Scenario: Reparenting a heading under a list item

- **WHEN** a heading node (and its subtree) is moved under a list-item parent
- **THEN** the moved heading and any heading descendants in that subtree are converted to nested `- ` list items

#### Scenario: Adding a checkbox to a heading node

- **WHEN** the user toggles a checkbox onto a node whose kind is `heading`
- **THEN** the node is converted to a `- [ ] ` list item (and any direct heading children become nested list items) so the resulting Markdown is valid

#### Scenario: Moving a heading under another heading

- **WHEN** a heading node is moved under another heading node of level `L` (where `L < 6`)
- **THEN** its heading level is adjusted to `L + 1` (and heading descendants shift accordingly, converting to list items if depth exceeds level 6)

### Requirement: Parse and serialize subtrees for clipboard operations

The document layer SHALL serialize any selected node and its descendants as standalone Markdown text and parse pasted Markdown text into a subtree ready for insertion.

#### Scenario: Copying and pasting a subtree

- **WHEN** a node with children is serialized for the clipboard and later parsed on paste under another node
- **THEN** the pasted subtree preserves its hierarchy, text, and checkbox states and conforms to valid nesting under the target parent
