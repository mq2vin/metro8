# Motion

**English** · [Lire en français](README.fr.md)

Animation classes, to replay in the preview.

## What to provide

- An `m8-anim-…` class on the element that comes in or leaves.
- `--m8-i` (0, 1, 2…) on each element of a series to stagger them.

```html
<section class="m8-anim-enter-page" style="--m8-i: 0">…</section>
<section class="m8-anim-enter-page" style="--m8-i: 1">…</section>
```

## Rules

- When a page opens: `m8-anim-enter-page` on the title, then on each group.
- Remove the class and add it again to replay the animation.
- The full list, with durations, is in [Motion](../../Motion.md).
