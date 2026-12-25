# SearchBox

**English** · [Lire en français](README.fr.md)

Search field with a button and suggestions.

## What to provide

- An `<input type="search">` and a `<button>`, each with an `aria-label`.
- If needed, an `m8-search-results` list; `<mark>` colors the part already typed.

```html
<div class="m8-search">
  <input type="search" placeholder="Search" aria-label="Search">
  <button aria-label="Start search"></button>
</div>
```

## Rules

- Five suggestions at most.
- The list shows when the field has focus; `aria-selected="true"` marks the active suggestion.
- Place it at the top right of the page, aligned with the title.
