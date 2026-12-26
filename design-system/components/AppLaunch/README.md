# AppLaunch

**English** · [Lire en français](README.fr.md)

Opens a page from its tile: the tile flips over, grows and shows its logo, then the page comes in.

## What to provide

- The optional script [`metro8-launch.js`](../../../metro8-launch.js), loaded in `<head>` after the style sheet, without `defer`.
- For a page in the same document: `data-m8-launch` with the id of an `m8-app` that starts out `hidden`.
- For another HTML page: an `m8-tile` link with `data-m8-launch` alone. That page loads the script too.
- `data-m8-home` on the button that goes back to the start screen.
- If needed, `data-m8-logo` to pick another icon and `data-m8-color` for another background.

```html
<script src="metro8-launch.js"></script>

<button class="m8-tile m8-teal" data-m8-launch="mail">
  <span class="m8-icon m8-icon-mail"></span>
  <span class="m8-tile-name">Mail</span>
</button>
<a class="m8-tile m8-blue" href="help.html" data-m8-launch>…</a>

<section class="m8-app" id="mail" hidden>
  <div class="m8-page">
    <button class="m8-back" data-m8-home aria-label="Back to Start"></button>
    <h1 class="m8-page-header">Mail</h1>
    <div class="m8-groups">…</div>
  </div>
</section>
```

## Rules

- Keep this animation for the start screen. Between two pages of an app, use `m8-anim-exit` then `m8-anim-enter-page`.
- The splash screen logo is the tile's own; without an icon, its name shows. It fits in 620 × 300 px, in the center.
- The page comes in block by block: the title, then each group. `data-m8-enter` names other blocks.
- The browser's Back button also goes back to the start screen.
- When someone turns on reduced motion, the page opens directly.
- Reconstructed flip: Microsoft describes this animation without publishing its values. The cross-fade and the page entrance are those of WinJS.
