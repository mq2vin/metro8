# LiveTile

**English** · [Lire en français](README.fr.md)

Content of a tile: text, a large number, an image, or two sides that scroll.

## What to provide

- An `m8-tile-content` block with an optional `m8-tile-head` first line and up to 3 lines (150 px) or 9 lines (310 px).
- For a number: `m8-tile-block` and its caption, `m8-tile-block-label`.
- For an image: `m8-tile-image` (full), `m8-tile-thumb` (thumbnail) or `m8-tile-banner` (banner).
- For an animated tile: `m8-tile-peek` holding two `m8-tile-face` elements.

```html
<button class="m8-tile m8-tile-wide m8-teal">
  <span class="m8-tile-peek">
    <span class="m8-tile-face"><span class="m8-icon m8-icon-mail"></span></span>
    <span class="m8-tile-face">
      <span class="m8-tile-content">
        <span class="m8-tile-head">Camille Roux</span>
        <span>Monday's meeting notes</span>
      </span>
    </span>
  </span>
  <span class="m8-tile-name">Mail</span>
</button>
```

## Rules

- Text stays on one line and is cut with an ellipsis; `m8-wrap` lets it wrap.
- Put the information itself on the tile (the message subject), not an invitation to open it.
- If the content moves, keep the name or logo still at the bottom left.
- The animation stops by itself when someone turns on reduced motion: the first side must be enough on its own.
