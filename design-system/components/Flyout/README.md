# Flyout

**English** · [Lire en français](README.fr.md)

Small temporary surface: a confirmation, a setting, a detail.

## What to provide

- An `m8-flyout` with `popover`, opened by `popovertarget`.
- A short text and at most one action.

```html
<button class="m8-button" popovertarget="del">Delete</button>
<div class="m8-flyout" id="del" popover>
  <p>This photo will be deleted.</p>
  <button class="m8-button">Delete</button>
</div>
```

## Rules

- Tapping outside closes it: no Cancel button.
- No title and no close button.
- Same placement rules as `Menu`. At most 510 px wide.
