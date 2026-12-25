# Rating

**English** · [Lire en français](README.fr.md)

Rating out of five stars.

## What to provide

- Five `m8-star` elements; `m8-user` for the rating given, `m8-average` for the average, `m8-tentative` while choosing.
- `role="img"` and the rating in the `aria-label`.

```html
<div class="m8-rating" role="img" aria-label="Rating: 3 out of 5">
  <span class="m8-star m8-user"></span> …
</div>
```

## Rules

- Do not mix a given rating and an average in the same row.
- `m8-small` (14 px) in a list.
