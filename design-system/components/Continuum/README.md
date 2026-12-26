# Continuum

**English** · [Lire en français](README.fr.md)

Goes from a title in a list to its page: everything turns away, and the title flies up to become the page's own.

## What to provide

- The optional script [`metro8-continuum.js`](../../../metro8-continuum.js), loaded in `<head>` after the style sheet, without `defer`.
- An `m8-entries` list of `m8-entry` items: an `m8-entry-title` title, an `m8-entry-meta` date if needed, then the summary.
- For a page in the same document: `data-m8-continuum` with the id of an `m8-app` that starts out `hidden`. Its title is the `m8-page-header`.
- For another HTML page: a link with `data-m8-continuum` alone. That page loads the script too.
- `data-m8-return` on the button that goes back to the list.

```html
<script src="metro8-continuum.js"></script>

<div class="m8-entries">
  <button class="m8-entry" data-m8-continuum="bikes">
    <span class="m8-entry-title">Bikes on the old railway line</span>
    <span class="m8-entry-meta">Wednesday</span>
    Twenty kilometers without a car.
  </button>
</div>

<section class="m8-app" id="bikes" hidden>
  <div class="m8-page">
    <button class="m8-back" data-m8-return aria-label="Back"></button>
    <h1 class="m8-page-header">Bikes on the old railway line</h1>
    <div class="m8-groups">…</div>
  </div>
</section>
```

## Rules

- Keep the same text in the list and in the page title: it is what ties the two together.
- Use it from a list to a detail. From the start screen to an app, prefer `AppLaunch`.
- Blocks leave and arrive from top to bottom. `data-m8-turn` names other ones.
- The arrow and the browser's Back button play the motion in reverse.
- When someone turns on reduced motion, the page changes directly.
- Reconstructed flight: in WinJS the title leaves one page, then enters the other. The turns themselves have the values of WinJS.
