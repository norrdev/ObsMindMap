# Topic relationships: design

## Intent

Draw an arrow from any topic to any other, as in Xmind, to show connections the tree cannot express. The note stays ordinary Markdown.

## Approaches

1. Hidden comment on the source plus a block ID on the target. Invisible in reading view, but not a real link.
2. List of relationships in the frontmatter. In one place, but goes stale when topics are deleted or copied.
3. **Chosen by the user:** a Markdown link that wraps the source topic's name, and an anchor on the target. It works as a link in Obsidian too. The cost is that the name shows as a link in the note.

## File format

```markdown
- [Идеи](#^k3f9a2)
  - Футболки
    - Собственные принты ^k3f9a2
```

- The anchor is an Obsidian block ID at the end of the target's line. An existing ID is reused; otherwise a short unique one is generated. Digits alone (`mc ^2`) are text, not an anchor.
- Any link to a `#^id` that exists in the same note draws an arrow, including hand-written `[[#^id|name]]`. The plugin itself writes `[name](#^id)`.
- A name can be wrapped only once. Further arrows, and arrows from a name that already contains a link, are added after it: `[Идеи](#^k3f9a2) [→](#^p7d1x8)`. (Our call.)
- A link whose anchor does not exist draws no arrow and is left untouched.

## Behaviour

- **Create:** "Add relationship" in the topic menu (right-click, long-press or "..."), then click the target. A dashed line follows the mouse. Esc or a click on empty space cancels. No arrow to itself, no duplicates.
- **Look:** dashed blue curve with an arrowhead, bowed clear of both topics (upwards, or downwards in the lower half of the map; around the right side when one topic is above the other), in every layout and in light and dark mode. It is drawn behind the topics and branches. It follows zoom, pan and folding.
- **On the map:** the name shows as plain text, so clicking it selects the topic. Anchors and `→` links are not shown. The inline editor shows only the name; links and anchor survive the edit.
- **Remove:** click the arrow, then Delete; on mobile, a "Remove" button. The name is unwrapped. The anchor stays, since other notes may link to it.
- **Fold:** an arrow is hidden while either end is folded away.
- **Delete topic:** links to anchors in the deleted branch are unwrapped. Cut and paste within the map keeps the anchor but not incoming arrows.
- **Copy and paste:** a pasted anchor that already exists in the note is dropped, so arrows keep pointing at the original. If an arrow inside the copied branch needs it, the copy gets a new one instead.
- Every change is one undo step.

## Non-goals

Labels, custom colours or line styles, dragging the curve's shape, arrows between notes.

## Constraints and checks

- Existing notes: block IDs that now show as text on the map become hidden there; the file keeps them.
- Checked in Obsidian: block IDs are recognised on headings, list items and folded topics.
- An arc can cross other topics on a dense map; it only avoids the two it connects.
- In a note without a title, an arrow to or from the root turns the file name into an H1, as renaming the root already does.
- Tests cover parsing, creating, removing, deleting and pasting; the curve is checked visually.
