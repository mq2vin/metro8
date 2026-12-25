# Progress

**English** · [Lire en français](README.fr.md)

Bar, dots and ring to show a wait.

## What to provide

- Known duration: `<progress class="m8-progress">` with `value` and `max`.
- Unknown duration: `m8-dots` (5 `<i>`) or `m8-ring` (5 `<i>`, 6 for `m8-large`).
- `m8-medium` or `m8-large` for the size; `role="progressbar"` and an `aria-label`.

```html
<progress class="m8-progress m8-medium" value="65" max="100"></progress>
<div class="m8-dots m8-medium" role="progressbar" aria-label="Loading"><i></i><i></i><i></i><i></i><i></i></div>
<div class="m8-ring m8-medium" role="progressbar" aria-label="Loading"><i></i><i></i><i></i><i></i><i></i></div>
```

## Rules

- Show nothing for a wait under 2 seconds.
- Dots when people can keep working, a ring when they have to wait.
- Beyond 10 seconds, offer to cancel.
- `m8-paused` dims a paused bar.
