# Panorama

**English** · [Lire en français](README.fr.md)

The Hub, the Windows Phone way: a canvas wider than the screen, with a giant title that glides slowly and a clean stop on each section.

## What to provide

- `m8-panorama` on the page, an `m8-panorama-title` title and an `m8-panorama-sections` block.
- One `m8-panorama-section` per topic, with its `m8-panorama-header` heading.
- If needed: an `m8-panorama-image` background image, an `m8-back` arrow, and the `m8-panorama-prev` and `m8-panorama-next` buttons.
- The `metro8-panorama.js` script, in the `<head>`.

```html
<script src="metro8/metro8-panorama.js"></script>

<main class="m8-panorama">
  <img class="m8-panorama-image" src="background.jpg" alt="">
  <h1 class="m8-panorama-title">videos</h1>
  <div class="m8-panorama-sections">
    <section class="m8-panorama-section">
      <h2 class="m8-panorama-header">continue</h2>
      …
    </section>
    <section class="m8-panorama-section">
      <h2 class="m8-panorama-header">recent</h2>
      …
    </section>
  </div>
  <button class="m8-panorama-prev" aria-label="Previous section"></button>
  <button class="m8-panorama-next" aria-label="Next section"></button>
</main>
```

## What the script does

- The page follows the mouse or the finger, then stops on the nearest section. One wheel notch, one trackpad gesture or one arrow key moves one section.
- After the last section, the first one comes back. With two sections, there is no loop.
- An arrow that leads nowhere disappears: both of them, if every section fits on the screen.
- A section taller than the screen scrolls up and down first.
- In a page that already scrolls up and down, the wheel stays with the page.
- When you return to the page, you find the section where you were.
- `metro8.panorama.go(element, 2)` goes to a section, counting from 0. The element emits `m8-section` on each arrival, with `event.detail.index`.
- If the person has reduced motion, everything changes directly and the title does not move.

## Rules

They come from Microsoft's guide for Windows Phone.

- Five sections at most, and fewer if their content is dense.
- A short title in lowercase, readable without the image. Neither its size nor its text changes.
- A dark, soft, low-contrast background image. The library already softens it; `--m8-panorama-opacity` sets this veil.
- No Pivot, map or slider inside a section: their gestures get in each other's way.
- For a long list to browse quickly, use Hub instead.

## Settings

| Variable | Role | Value |
|---|---|---|
| `--m8-panorama-step` | From one section to the next | at least 480 px, 44% of the width or 80% of the height; 90% of the width on a phone |
| `--m8-panorama-left` | Left margin | 60 px |
| `--m8-panorama-gap` | Space between two sections | 60 px |
| `--m8-panorama-opacity` | Strength of the background image | 0.32 |

To bring the sections closer, put the width of their content plus the space you want in `--m8-panorama-step`, and that space in `--m8-panorama-gap`. For 310 px tiles and a 30 px space:

```html
<main class="m8-panorama" style="--m8-panorama-step: 340px; --m8-panorama-gap: 30px">
```

Without this setting, from three sections on, the script widens them if needed so that the loop works in a large window. With it, your width is kept; if the sections no longer fill the window, you go from one end to the other, with no loop.

The order of the speeds (sections, then image, then title) and the loop are Microsoft's. The exact speeds, the 550 ms duration and the sizes in a large window are reconstructed. On a phone, section headings and margins keep the original proportions.
