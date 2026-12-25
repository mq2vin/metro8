# CheckRadio

**English** · [Lire en français](README.fr.md)

Checkbox and radio button, with their text.

## What to provide

- A `<label class="m8-check">` holding the `<input>`, then the text.

```html
<label class="m8-check"><input type="checkbox" checked>Get alerts</label>
<label class="m8-check"><input type="radio" name="unit">Celsius</label>
```

## Rules

- Checkboxes: independent choices. Radio buttons: a single choice, 2 to 7 options.
- If the effect is immediate, with no Save button, prefer `ToggleSwitch`.
- One option per line.
