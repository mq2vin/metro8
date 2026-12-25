# Icon

**English** · [Lire en français](README.fr.md)

Font of 196 single-color icons.

## What to provide

- `m8-icon` and the name: `m8-icon-mail`.
- The size, with `font-size`: 14pt in a ring, 20pt in a list, 64px on a tile.

```html
<span class="m8-icon m8-icon-mail" aria-hidden="true"></span>
```

## Rules

- One color only: that of the nearby text.
- Always paired with a word, visible or in the button's `aria-label`.
- Never redraw an icon: if one is missing, pick a close match from the list.
- In a command the icon is circled; anywhere else it stands alone.
