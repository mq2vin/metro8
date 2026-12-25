# SelectionList

**English** · [Lire en français](README.fr.md)

Grid of items that can be selected.

## What to provide

- An `m8-list` (`role="listbox"`) and `m8-item` elements (`role="option"`).
- `aria-selected`, toggled in script.

```html
<div class="m8-list" role="listbox" aria-multiselectable="true">
  <button class="m8-item" role="option" aria-selected="true">…</button>
</div>
```

## Rules

- Selection: a 4 px border and a checked corner, in `m8-accent`.
- Selecting an item opens `AppBar` with the available actions.
- `m8-tile-gap` between items. For items larger than 280 px on a side, set `--m8-press` to 1 - 7 / size.
