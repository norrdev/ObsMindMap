# Proposal

## Why

ObsMindMap currently declares `isDesktopOnly: true` in `manifest.json` and assumes a mouse-and-keyboard desktop environment, blocking Obsidian Mobile (iOS and Android) users from loading or editing mind maps. The codebase already uses zero Node.js or Electron APIs and bundles for browser targets, so enabling mobile support requires only lifting the desktop-only flag and adapting touch interactions, inline editing, and the canvas toolbar for small touchscreens.

## What Changes

- Enable mobile loading by setting `isDesktopOnly: false` in `manifest.json`.
- Make canvas touch gestures safe for pan and pinch-zoom by keeping touch pointers out of desktop drag-and-drop initiation and cleaning up drag state on `pointercancel`.
- Add a mobile selection action bar (`+ Child`, `+ Sibling`, `Edit`, `...` menu) when a node is selected on mobile, plus touch long-press (~500ms without movement) to open Obsidian's native node action menu (`Menu.showAtPosition`).
- Adapt the inline node editor on mobile so it pins to the top of the view container above the virtual keyboard (`16px` font size, `enterkeyhint="done"`, and explicit `Done` / `Cancel` controls).
- Make the canvas toolbar responsive on mobile with horizontal scrolling within the viewport width, touch-friendly button sizing (`>= 36px`), and bottom safe-area inset padding.
- Keep branch drag-and-drop scoped to mouse/pen pointers; on touch devices, users reorganize branches via `Cut` and `Paste as child` in the node menu.

## Capabilities

### New Capabilities

### Modified Capabilities

- `obsidian-plugin-integration`: Support loading and running the plugin on Obsidian Mobile (iOS and Android) in addition to desktop.
- `visual-mindmap-editor`: Support touch-safe pan/pinch-zoom, mobile node editing via selection action bar and long-press menu, keyboard-safe mobile inline editing, and a responsive mobile toolbar.

## Impact

- `manifest.json`: `isDesktopOnly` changed from `true` to `false`.
- `src/view/interactions.ts` and `src/view/interaction-logic.ts`: touch-aware pointer handling, `pointercancel` cleanup, long-press context menu, mobile selection action bar, and mobile top-pinned inline editor with `Done`/`Cancel`.
- `src/view/toolbar.ts` and `styles.css`: responsive `.is-mobile` toolbar layout, tap target sizing, safe-area inset spacing, and mobile inline editor/action bar styles.
- `src/view/interactions.test.ts` and `src/view/toolbar.test.ts`: unit tests for touch gesture filtering, long-press cancellation, and mobile action bar behavior.
- No new runtime dependencies; bundle remains browser-only.
