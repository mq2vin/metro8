# Button

**English** · [Lire en français](README.fr.md)

Triggers an action on the page.

## What to provide

- A verb: "Save", "Clear all".
- `m8-button-accent` for the main action.

```html
<button class="m8-button m8-button-accent">Save</button>
<button class="m8-button">Cancel</button>
```

## Rules

- One accent button per screen or message.
- At least 90 × 32 px; the button widens with its text, which stays on one line.
- 20 px between two buttons, with the main action on the left.
- No icon in a button: for an icon, use an `AppBar` command.
