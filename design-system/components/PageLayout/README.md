# PageLayout

**English** · [Lire en français](README.fr.md)

Standard page: back button, large title and content set on the grid.

## What to provide

- `m8-page` on the container, `m8-page-header` on the `<h1>`.
- An `m8-back` if needed, then the content.

```html
<div class="m8-page">
  <button class="m8-back" aria-label="Back"></button>
  <h1 class="m8-page-header">Photos</h1>
  <div class="m8-groups">…</div>
</div>
```

## Rules

- Title baseline 100 px from the top, content at `m8-content-top`, everything aligned on `m8-margin-left`.
- Content runs off the right edge and scrolls horizontally; the wide left margin hints at it.
- `m8-group-gap` between groups, `m8-list-gap` between text columns, `m8-tile-gap` between images.
- No frames or rules to organize the page: only alignment, text size and empty space.
