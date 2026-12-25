# Hub

**English** · [Lire en français](README.fr.md)

Landing page split into side-by-side sections, each with its own title.

## What to provide

- An `m8-hub`; one `m8-hub-section` per topic.
- An `m8-hub-header`: a link or button if it leads to a page (a chevron is added), a plain title otherwise.

```html
<div class="m8-hub">
  <section class="m8-hub-section">
    <a class="m8-hub-header" href="#">News</a>
    …
  </section>
</div>
```

## Rules

- Show real content, not a menu of links.
- Three to six sections, the most important one on the left.
