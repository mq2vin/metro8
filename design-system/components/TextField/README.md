# TextField

**English** · [Lire en français](README.fr.md)

Text field, text area and drop-down list.

## What to provide

- A `<label class="m8-label">` above the field.
- `m8-input`, `m8-textarea` or `m8-select` on the native element.
- `m8-picker` around several lists for a date or a time.

```html
<label class="m8-label" for="name">Name</label>
<input class="m8-input" id="name" placeholder="Camille Roux">
```

## Rules

- Light fields in both themes, black text (`m8-field-fg`).
- Placeholder text does not replace the label.
- On error, the `m8-field-invalid` outline comes with a message in `m8-type-xx-small` below the field.
- Fewer than 8 choices: prefer radio buttons.
