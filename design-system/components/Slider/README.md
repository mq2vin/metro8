# Slider

**English** · [Lire en français](README.fr.md)

Picks an approximate value in a range.

## What to provide

- `<input type="range" class="m8-slider">` and a label.

```html
<label class="m8-label" for="vol">Volume</label>
<input type="range" class="m8-slider" id="vol" value="60">
```

## Rules

- For four values or more. For an exact value, use a text field.
- 11 px track and square thumb; the touch area is 60 px.
- Apply the value while sliding, not afterward.
