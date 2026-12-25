# NavBar

**English** · [Lire en français](README.fr.md)

Navigation commands of 210 × 50 px, at the top of the screen.

## What to provide

- A `<nav>` with an `aria-label`.
- `m8-nav-command` links or buttons with an icon; `aria-current="page"` on the page being shown.

```html
<nav class="m8-navbar" aria-label="Sections">
  <a class="m8-nav-command" href="#" aria-current="page"><span class="m8-icon m8-icon-home"></span>Home</a>
</nav>
```

## Rules

- Destinations only; actions go in `AppBar`.
- One word per command.
