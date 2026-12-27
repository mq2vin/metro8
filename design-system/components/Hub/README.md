# Hub

**English** · [Lire en français](README.fr.md)

The entry page of an app: a large title, then sections side by side, each with its own heading.

## What to provide

- `m8-hub-page` on the page, with the `m8-page-header` title, which stays in place.
- One `m8-hub`; one `m8-hub-section` per topic.
- One `m8-hub-header`: a link or button if it leads to a page (a chevron is added), otherwise a plain heading.

```html
<main class="m8-hub-page">
  <h1 class="m8-page-header">Library</h1>
  <div class="m8-hub">
    <section class="m8-hub-section">
      <h2 class="m8-hub-header">Continue</h2>
      <div class="m8-tiles">…</div>
    </section>
    <section class="m8-hub-section">
      <a class="m8-hub-header" href="#">Movies</a>
      …
    </section>
  </div>
</main>
```

## Rules

- This is the entry to your app. StartScreen imitates the Windows Start screen, which launches apps.
- Show real content, not a menu of links.
- Three to six sections, the most important one on the left.
- Tiles fill from top to bottom, then to the right: the section is exactly as wide as its tiles. They take 4 rows of 70 px, or 6 if the window is at least 700 px high; `--m8-rows` changes this number.
- `metro8-scroll.js` scrolls the sections with the mouse wheel.
- For the Windows Phone style, with a stop on each section, see Panorama.
