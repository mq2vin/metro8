# BackButton

**English** · [Lire en français](README.fr.md)

A 41 px circle that goes back to the previous page.

## What to provide

- An `aria-label`.
- `m8-back-small` (30 px) in the header of a pane.

```html
<button class="m8-back" aria-label="Back"></button>
```

## Rules

- Place it to the left of the page title, in the `m8-margin-left` margin. Inside `m8-page` it goes there by itself.
- With no previous page, disable it: it disappears without shifting the title.
