# AppBar

**English** · [Lire en français](README.fr.md)

Bar of round commands at the bottom of the screen, for actions on the content.

## What to provide

- Two `<div>` elements: commands for the selection on the left, commands for the page on the right.
- For each command: an icon and a short label.
- `aria-pressed` for a two-state command, `<hr class="m8-command-separator">` to separate.
- `popover` to open and close it with its animation, `m8-top` or `m8-bottom` to pin it.

```html
<div class="m8-appbar m8-bottom">
  <div>
    <button class="m8-command"><span class="m8-icon m8-icon-edit"></span><span class="m8-command-label">Edit</span></button>
  </div>
  <div>
    <button class="m8-command"><span class="m8-icon m8-icon-add"></span><span class="m8-command-label">Add</span></button>
  </div>
</div>
```

## Rules

- Ten commands at most; beyond that, group them in a `Menu`.
- Under 700 px wide: `m8-reduced` hides the labels, which move to `aria-label`.
- Do not put a form's main action here: that is what `Button` is for.
