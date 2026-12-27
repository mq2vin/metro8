# StartScreen

**English** · [Lire en français](README.fr.md)

Start screen: a title and groups of tiles that scroll horizontally.

## What to provide

- A short title in `m8-start-title`.
- An `m8-groups` with one `m8-tiles` per group.

```html
<main class="m8-start">
  <h1 class="m8-start-title">Start</h1>
  <div class="m8-groups">
    <div class="m8-tiles">…</div>
    <div class="m8-tiles">…</div>
  </div>
</main>
```

## Rules

- For launching apps only. For the entry page of your own app, use Hub.
- `m8-start-bg` background in both themes, text in `m8-on-accent`.
- Three rows of medium tiles for a screen 768 px high.
- `m8-group-gap` between two groups; do not draw a separator.
