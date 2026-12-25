# FlipView

**English** · [Lire en français](README.fr.md)

Shows images one at a time, with two arrows.

## What to provide

- An `m8-flipview` with a height, the current image, and two buttons, `m8-flip-prev` and `m8-flip-next`, with an `aria-label`.
- Changing the image is done in script.

```html
<div class="m8-flipview">
  <img src="…" alt="…">
  <button class="m8-flip-prev" aria-label="Previous"></button>
  <button class="m8-flip-next" aria-label="Next"></button>
</div>
```

## Rules

- Fewer than 10 images; up to 25 with a position indicator.
- Keep the arrows on the image, with no page background behind them.
