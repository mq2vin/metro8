# SettingsPane

**English** · [Lire en français](README.fr.md)

Settings pane that slides in from the right edge.

## What to provide

- An `m8-settings` with `popover` and `data-theme="light"`.
- An `m8-settings-header` with a back button and a title. Then `m8-settings-content` and its `m8-settings-section` elements.

```html
<div class="m8-settings m8" id="settings" popover data-theme="light">
  <div class="m8-settings-header">
    <button class="m8-back m8-back-small" popovertarget="settings" aria-label="Close"></button>
    <h2>Settings</h2>
  </div>
  <div class="m8-settings-content">…</div>
</div>
```

## Rules

- Always light, even in a dark app; header in `m8-accent`.
- Settings apply right away: no Save button.
- `m8-wide` (646 px) only if the content requires it.
