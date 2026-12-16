# Design

## Context

See `proposal.md` for motivation. The plugin already bundles with `--target=browser` and uses zero Node.js or Electron APIs, and `@markmap/view` v1 relies on `d3-zoom` for pan and pinch-zoom. On mobile (iOS and Android), the remaining blockers are `manifest.json` (`isDesktopOnly: true`), pointer-event conflicts in `src/view/interactions.ts`, lack of keyboard-free node editing actions, inline editor placement relative to the virtual keyboard, and toolbar overflow on narrow screens.

## Goals / Non-Goals

**Goals:**
- Allow Obsidian Mobile (iOS/Android) to load and run ObsMindMap seamlessly.
- Keep touch pan and pinch-zoom completely unobstructed even when a gesture starts on top of a node.
- Provide fast, discoverable node editing on mobile via a compact selection action bar + touch long-press native menu.
- Keep the inline editor usable above the virtual keyboard without requiring `Escape` or `Enter` hardware keys.
- Ensure the canvas toolbar fits narrow mobile screens with touch-friendly hit targets and safe-area insets.

**Non-Goals:**
- Touch drag-and-drop branch reorganization (users move branches via `Cut` / `Paste as child` on touch; mouse/pen drag-and-drop remains unchanged).
- Custom mobile-only modal dialogs or separate mobile view classes.

## Decisions

### 1. Touch pointer separation & `pointercancel` cleanup
- **Decision:** In `InteractionController.handlePointerDown`, skip drag initiation when `e.pointerType === "touch"` (do not call `stopPropagation()`), so `d3-zoom` receives all single-finger pan and two-finger pinch gestures natively. Also listen for `window` `pointercancel` alongside `pointerup` to clear drag visuals/state.
- **Alternative considered:** Long-press-to-drag on touch. Rejected for this release because it conflicts with long-press context menu and is fragile across iOS WebKit scroll/pinch arbitration.

### 2. Mobile node editing: Selection action bar + touch long-press menu
- **Decision:** Extract building the node `Menu` into a shared helper (`openNodeMenu(nodeId, position)`). On mobile (`Platform.isMobile`, passed in from `MindMapView`), render a compact floating `.obsmindmap-node-actions` bar whenever a node is selected (`+ Child`, `+ Sibling` for non-root, `Edit`, and `...` which calls `openNodeMenu`). Sync the bar via `interactions.setSelectedNode(nodeId)` called from `MindMapView` alongside `renderer.setSelectedNode()` (in `selectNode` and `renderCurrent`), and deselect (`onSelect(null)`) when tapping empty SVG background so the bar can be dismissed cleanly. In addition, detect single-finger touch long-press (~500ms, cancelled before early-return on any secondary pointerdown `!e.isPrimary`, on > 10px movement, on `pointerup`/`pointercancel`, and in `destroy()`) and open the same `Menu` via `menu.showAtPosition({ x, y })`, suppressing the trailing `click` event.
- **Testability:** Because `obsidian` has no JS runtime in `bun test`, keep pure decision helpers (`shouldStartNodeDrag`, `getMobileNodeActions`, long-press movement/cancel checks) in `src/view/interaction-logic.ts` so `src/view/interactions.test.ts` tests them directly without importing `obsidian`.
- **Rationale:** Combines fast one-tap editing (`Tap -> + Child -> type -> Done`) with familiar iOS/Android long-press access to all secondary actions (`Checkbox`, `Copy`, `Cut`, `Paste`, `Delete`) without duplicating every menu item as buttons.
- **Alternative considered:** Long-press menu only. Rejected because adding multiple nodes sequentially becomes slow and undiscoverable.

### 3. Top-pinned mobile inline editor with `Done` / `Cancel`
- **Decision:** When `isMobile` is true, `startInlineEdit` wraps the `<textarea>` in a top-pinned bar (`.obsmindmap-inline-editor-bar`) anchored near the top of `.obsmindmap-container` (`font-size: 16px` to prevent iOS WebKit auto-zoom, `enterKeyHint = "done"`) with explicit `Done` and `Cancel` buttons. Use `pointerdown` `preventDefault()` on those buttons so tapping `Cancel` does not trigger textarea `blur` commit first.
- **Alternative considered:** Keeping the textarea over the node and relying on `visualViewport` math. Rejected because `visualViewport` behavior varies between iOS WKWebView and Android WebView, whereas top-anchoring is simple, predictable, and always above the keyboard.

### 4. Responsive mobile toolbar via `.is-mobile` CSS
- **Decision:** Keep `CanvasToolbar` markup unchanged and style `.is-mobile .obsmindmap-toolbar` in `styles.css` with `max-width: calc(100% - 16px)`, `overflow-x: auto`, `bottom: calc(12px + env(safe-area-inset-bottom))`, and `min-height: 36px` touch targets. Position `.obsmindmap-node-actions` cleanly above the toolbar (or at bottom-left / above bottom bar) so the two bars never overlap.
- **Rationale:** Zero structural duplication between desktop and mobile toolbars.

## Risks / Trade-offs

- **iOS clipboard `readText()` restrictions** → `navigator.clipboard.readText()` may prompt or fail on iOS WKWebView; `MindMapView` already catches clipboard errors and shows a `Notice`, so failure is graceful and non-destructive.
- **Synthetic `click` after long-press on mobile** → Suppress the next `click` on the SVG for a short window (~400ms) after a long-press triggers so lifting the finger does not immediately dismiss the menu or re-select/toggle an underlying target.
- **Overlap between mobile toolbar and selection action bar** → Stack `.obsmindmap-node-actions` above `.obsmindmap-toolbar` using consistent CSS spacing and hide the action bar while inline editing is active.
