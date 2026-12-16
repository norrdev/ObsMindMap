# Tasks

## 1. Mobile Manifest & Pointer Safety

- [ ] 1.1 Set `isDesktopOnly: false` in `manifest.json` and verify `bun run build` outputs a clean browser bundle with only `obsidian` and `electron` external
- [ ] 1.2 Add `shouldStartNodeDrag(pointerType, button, isEditing)` in `src/view/interaction-logic.ts`, update `src/view/interactions.ts` so `handlePointerDown` uses it (allowing `d3-zoom` pan/pinch-zoom freely from any node on touch) and cleans up active drags on `window` `pointercancel`; verify touch/mouse/pen drag gating in `src/view/interactions.test.ts`

## 2. Mobile Node Editing (Selection Bar, Long-Press Menu & Inline Editor)

- [ ] 2.1 Add pure long-press threshold/cancellation helper in `src/view/interaction-logic.ts`, extract `openNodeMenu(nodeId, position)` in `src/view/interactions.ts` (using `menu.showAtPosition`), and wire single-finger touch long-press (~500ms, cancelling before early-return on secondary pointer `!e.isPrimary`, >10px movement, `pointerup`, `pointercancel`, and in `destroy()`, while suppressing the trailing `click`); verify threshold and cancellation logic in `src/view/interactions.test.ts`
- [ ] 2.2 Add `getMobileNodeActions(isRoot)` in `src/view/interaction-logic.ts` and render the mobile selection action bar (`+ Child`, `+ Sibling` for non-root, `Edit`, `...` menu) in `src/view/interactions.ts` wired from `MindMapView` (`Platform.isMobile`), syncing via `interactions.setSelectedNode(nodeId)` in `selectNode()` and `renderCurrent()`, hiding during inline edit, and deselecting (`onSelect(null)`) when tapping empty SVG background; verify root vs non-root action logic in `src/view/interactions.test.ts`
- [ ] 2.3 Update `startInlineEdit` in `src/view/interactions.ts` so mobile mode renders a top-pinned editor bar (`font-size: 16px`, `enterKeyHint = "done"`) with `Done` and `Cancel` buttons (using `pointerdown` `preventDefault()` to prevent `blur` commit race on `Cancel`); verify `bun run typecheck` and `bun run build` succeed

## 3. Responsive Mobile Styling, Docs & Verification

- [ ] 3.1 Add `.is-mobile` responsive styles in `styles.css` for `.obsmindmap-toolbar` (viewport-clamped horizontal scroll, `>= 36px` tap targets, `env(safe-area-inset-bottom)`), `.obsmindmap-node-actions` (stacked cleanly above the toolbar), and `.obsmindmap-inline-editor-bar`, ensure `.obsmindmap-svg` sets `touch-action: none`, and update `README.md` to document mobile support and touch controls; verify `bun run typecheck` and `bun run build` pass
- [ ] 3.2 Run full `bun test`, `bun run typecheck`, and `bun run build` to verify all unit tests and production bundle succeed with zero regressions
