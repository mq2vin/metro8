# ToggleSwitch

**English** · [Lire en français](README.fr.md)

Turns a setting on or off, with immediate effect.

## What to provide

- An `m8-toggle-header` title.
- The `<input type="checkbox" role="switch">`, placed before the value.
- The two state texts in `data-on` and `data-off`.

```html
<label class="m8-toggle">
  <span class="m8-toggle-header">Wi-Fi</span>
  <input type="checkbox" role="switch" checked>
  <span class="m8-toggle-value" data-on="On" data-off="Off"></span>
</label>
```

## Rules

- Always write the state in words: color alone is not enough.
- Name the setting, not the action: "Wi-Fi", not "Turn on Wi-Fi".
