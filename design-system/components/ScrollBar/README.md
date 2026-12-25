# ScrollBar

**English** · [Lire en français](README.fr.md)

The Windows 8 scroll bar, invisible at rest.

## What to provide

- Nothing for the page and the library's own regions: start screen, hub, settings pane, menus, flyouts, suggestions, text area.
- `m8-scroll` on any other region that scrolls.
- `m8-no-scrollbar` to hide a bar completely.
- The optional script [`metro8-scroll.js`](../../../metro8-scroll.js) for the exact Windows 8 behavior.

```html
<script src="metro8-scroll.js" defer></script>
<div class="m8-scroll" style="height: 300px">…</div>
```

## Rules

- With the script: the bar appears over the content when the mouse moves, then fades after 3 seconds. With a finger, a 4 px indicator fades after 0.5 seconds.
- Without the script: the browser's own bar takes these measurements and shows while the mouse is in the region. Its 17 px stay reserved.
- Scroll a page in one direction only, and never put a scrolling region inside another one that goes the same way.
- Let an item be cut off at the edge: that is what hints at more content, not the bar.
- Keep `m8-no-scrollbar` for regions people can move through some other way, with buttons for example.
