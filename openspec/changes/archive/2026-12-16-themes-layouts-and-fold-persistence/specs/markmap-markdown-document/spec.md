# Spec Delta

## MODIFIED Requirements

### Requirement: Parse Markmap Markdown into an editable node tree

The document layer SHALL parse standard Markmap Markdown containing YAML frontmatter, headings (`#` through `######`), unordered lists (`-`, `*`, `+`), ordered lists (`1.`), task checkboxes (`- [ ]` / `- [x]`), and Markmap fold magic comments (`<!-- markmap: fold -->`, `<!-- markmap: foldAll -->`, `<!-- fold -->`, `<!-- fold all -->`, `<!-- fold recursively -->`) into a structured node tree.

#### Scenario: Parsing a hybrid headings-and-lists document

- **WHEN** a `.md` file contains YAML frontmatter, `#`–`###` headings, nested `-` bullet items, task checkboxes, and `<!-- markmap: fold -->` comments
- **THEN** the parser produces a tree that preserves each node's kind (`heading` or `list`), depth/parent-child hierarchy, raw Markdown text, checkbox state (`checked`, `unchecked`, or `none`), fold state, and verbatim YAML frontmatter

#### Scenario: Parsing a file with multiple top-level items or no H1

- **WHEN** a `.md` file has multiple top-level headings or starts directly with a list
- **THEN** the parser attaches them under a virtual document root so the entire file can be viewed and edited without losing content

#### Scenario: Parsing single-node and recursive fold magic comments

- **WHEN** a heading or list item has an inline or next-line `<!-- markmap: fold -->` / `<!-- fold -->` comment or a `<!-- markmap: foldAll -->` / `<!-- fold all -->` / `<!-- fold recursively -->` comment
- **THEN** the parser records the node's fold mode (`fold` for single-node collapse, `foldAll` for recursive collapse) and strips the magic comment from the node's display text

### Requirement: Serialize the node tree back to valid Markmap Markdown

The document layer SHALL serialize the node tree back to Markdown while preserving YAML frontmatter verbatim (unless specific `markmap` options are explicitly updated), maintaining original node kinds (`heading` vs `list`) where structurally valid, preserving inline Markdown syntax, and emitting canonical Markmap fold magic comments (`<!-- markmap: fold -->` and `<!-- markmap: foldAll -->`) for collapsed nodes.

#### Scenario: Round-tripping an unmodified document

- **WHEN** a supported hybrid Markmap document is parsed and serialized without structural mutations
- **THEN** its YAML frontmatter, heading levels, list nesting, checkbox markers, fold comments (`fold` and `foldAll`), and node text are preserved

#### Scenario: Creating a new mind map document template

- **WHEN** a new mind map document is initialized from scratch with a title
- **THEN** the serialized output contains YAML frontmatter with a `markmap` key, a single `# <Title>` heading, and child nodes serialized as `- ` bullet list items

#### Scenario: Updating markmap frontmatter options non-destructively

- **WHEN** a `markmap` frontmatter option such as `theme`, `layout`, or `colorScheme` is updated on a document that already has other frontmatter keys or other `markmap` options
- **THEN** the serializer updates or inserts only the targeted key under `markmap:` (creating a YAML frontmatter block with `markmap:` if none existed) while leaving all unrelated frontmatter keys intact
