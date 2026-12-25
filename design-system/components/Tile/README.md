# Tile

**English** · [Lire en français](README.fr.md)

Colored shortcut on the start screen, in four sizes.

## What to provide

- The size: nothing (150 × 150), `m8-tile-small` (70), `m8-tile-wide` (310 × 150) or `m8-tile-large` (310 × 310).
- A color: `m8-teal`, `m8-blue`, `m8-purple`, `m8-dark-purple`, `m8-red`, `m8-orange`, `m8-green`, `m8-sky-blue`, or an `m8-accent-…` for a flat color without a gradient.
- An icon, a name, and if needed a badge from 1 to 99 (`99+` beyond that).
- An `m8-tiles` container: a grid with a step of `m8-tile-small`, `--m8-columns` cells wide (8 by default).

```html
<div class="m8-tiles">
  <button class="m8-tile m8-tile-wide m8-teal">
    <span class="m8-icon m8-icon-mail"></span>
    <span class="m8-tile-name">Mail</span>
    <span class="m8-tile-badge">12</span>
  </button>
</div>
```

## Rules

- Space tiles by `m8-tile-gap`, never more, never less.
- A small tile has no visible name: give it an `aria-label`.
- Vary the colors between neighbors, but keep the same color for the same app.
- No shadow, no rounded corners, no added border: the gradient and the `m8-tile-edge` hairline are enough.
