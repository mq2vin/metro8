# Menu

**English** · [Lire en français](README.fr.md)

List of actions tied to a button.

## What to provide

- `<button>` elements; `aria-checked` adds the check mark, `<hr>` separates two families.
- `popover` and `popovertarget` to open and close it.

```html
<button class="m8-button" popovertarget="sort">Sort</button>
<div class="m8-menu" id="sort" popover>
  <button role="menuitemcheckbox" aria-checked="true">By name</button>
  <button role="menuitemcheckbox" aria-checked="false">By date</button>
</div>
```

## Rules

- Six items at most, 40 px each.
- It opens above its button; add `m8-below`, `m8-left` or `m8-right` if it opens elsewhere, so the motion starts from the button.
- Position the menu in script (`left`, `top`), 10 px away from the button.
