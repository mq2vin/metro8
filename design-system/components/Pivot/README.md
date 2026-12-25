# Pivot

**English** · [Lire en français](README.fr.md)

Tabs in very large text to move from one view to another.

## What to provide

- `m8-pivot-header` buttons inside `m8-pivot-headers`, with `aria-selected="true"` on the active one.
- The content in `m8-pivot-item`.
- Switching tabs is done in script.

```html
<div class="m8-pivot-headers" role="tablist">
  <button class="m8-pivot-header" role="tab" aria-selected="true">recent</button>
  <button class="m8-pivot-header" role="tab" aria-selected="false">all</button>
</div>
```

## Rules

- Lowercase headers, one or two words, five tabs at most.
- Incoming content takes `m8-anim-slide-left-in` (next tab) or `m8-anim-slide-right-in` (previous tab).
- Headers may be cut off on the right: that is what invites people to swipe.
