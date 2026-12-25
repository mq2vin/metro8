# MessageDialog

**English** · [Lire en français](README.fr.md)

Interrupts the person for a decision or a blocking error.

## What to provide

- A `<dialog class="m8-dialog m8" data-theme="light">`, opened with `showModal()`.
- A title, one sentence, one or two buttons.

```html
<dialog class="m8-dialog m8" data-theme="light">
  <h2>No connection</h2>
  <p>Check your network, then try again.</p>
  <form method="dialog" class="m8-dialog-buttons">
    <button class="m8-button m8-button-accent">Try again</button>
    <button class="m8-button">Close</button>
  </form>
</dialog>
```

## Rules

- A white band across the full width, with the content in the middle half.
- The title says what is happening, the sentence says what to do.
- For a simple confirmation, prefer `Flyout`.
- Reconstructed layout: Microsoft does not publish its measurements.
