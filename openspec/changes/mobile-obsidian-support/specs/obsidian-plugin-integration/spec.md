# Spec Delta

## ADDED Requirements

### Requirement: Support Obsidian Mobile compatibility

The plugin SHALL declare mobile compatibility in its manifest and run on Obsidian Mobile (iOS and Android) without relying on desktop-only Node.js or Electron APIs.

#### Scenario: Loading the plugin on Obsidian Mobile

- **WHEN** the plugin is installed and enabled on Obsidian for iOS or Android
- **THEN** Obsidian loads the plugin without desktop-only restrictions, auto-opens notes with `markmap` frontmatter in the MindMap view, and supports creating mind maps and switching between MindMap and Markdown views
