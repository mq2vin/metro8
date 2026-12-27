# metro8

**English** · [Lire en français](README.fr.md)

The Metro design of Windows 8 / 8.1 in pure CSS, with no dependencies and no JavaScript required. Sizes, font weights and animations come from Microsoft's own code and documentation.

**[Open the demo](https://mq2vin.github.io/metro8/?lang=en)** · **[Read the documentation](https://mq2vin.github.io/metro8/docs/?lang=en)**

![Start screen built with metro8: colored tiles on a dark purple background](docs/start.png)

![Buttons and form fields in the dark and light themes](docs/components.png)

## What's in this repository

| File or folder | Purpose |
|---|---|
| `metro8.css`, `metro8.min.css` | The library, readable or minified |
| `metro8-scroll.js` | Optional script: the Windows 8 scroll bar |
| `metro8-launch.js` | Optional script: open a page from its tile, with the Windows 8 animation |
| `metro8-continuum.js` | Optional script: go from a title in a list to its page, in the Windows Phone way |
| `metro8-panorama.js` | Optional script: an entry page with gliding sections, like on Windows Phone |
| `metro8-react.js`, `metro8-react.d.ts` | Optional: the two transitions above with React Router |
| `fonts/` | Selawik (fallback font) and the 196-icon font |
| `index.html` | The demo, in English and French: every component, animation and icon |
| [`design-system/`](design-system/README.md) | Colors and sizes as variables, 30 components with usage rules |
| `docs/` | The documentation site, in English and French, and the screenshots |
| `licenses/` | Licenses of the third-party parts |

The component previews and the CSS comments are in French.

## Installation

With npm, in a Vite project for example:

```bash
npm install @mq2vin/metro8
```

```js
import '@mq2vin/metro8/metro8.min.css';
import '@mq2vin/metro8/metro8-scroll.js'; // the optional scripts are imported the same way
```

Without npm, download the repository (**Code** button, then **Download ZIP**). Copy `metro8.min.css` and the `fonts/` folder side by side into your project, for example in `metro8/`, then add:

```html
<link rel="stylesheet" href="metro8/metro8.min.css">
```

In both cases, put the class `m8` on the page:

```html
<body class="m8">                    <!-- dark theme -->
<body class="m8 m8-light">           <!-- light theme -->
<body class="m8 m8-accent-cobalt">   <!-- another accent color -->
```

With React, write `className="m8-button"`. The [React guide](docs/React.md) shows how to follow the state of the components and animate pages with React Router.

To see every component, open `index.html` in a browser, or the [online demo](https://mq2vin.github.io/metro8/?lang=en).

### Scroll bar (optional)

In Windows 8 the scroll bar stays invisible, appears over the content when the mouse moves, then fades after 3 seconds. To get it, copy `metro8-scroll.js` as well and add:

```html
<script src="metro8/metro8-scroll.js" defer></script>
```

It covers the page when `m8` is on `<body>`, the library's own scrolling regions, and any element with the `m8-scroll` class. Without the script, the browser's bar takes the Windows 8 sizes and colors, and shows only while the mouse is in the region. Add `m8-no-scrollbar` to hide a bar completely.

### Opening a page from its tile (optional)

In Windows 8 the tile you click flips over, grows to fill the screen and shows the app's logo, then the page comes in. To get it, copy `metro8-launch.js` and load it in `<head>`, after the style sheet and without `defer`:

```html
<script src="metro8/metro8-launch.js"></script>

<button class="m8-tile m8-teal" data-m8-launch="mail">…</button>
<section class="m8-app" id="mail" hidden>…</section>
```

A tile can also be a link to another HTML page. The [AppLaunch guide](design-system/components/AppLaunch/README.md) shows both.

### Going from a title to its page (optional)

In Windows Phone the title you tap stays while everything else turns away, then becomes the title of the next page. To get this, copy `metro8-continuum.js` and load it the same way:

```html
<script src="metro8/metro8-continuum.js"></script>

<button class="m8-entry" data-m8-continuum="article">…</button>
<section class="m8-app" id="article" hidden>…</section>
```

The [Continuum guide](design-system/components/Continuum/README.md) has the details.

### Gliding sections (optional)

The Windows Phone Panorama is a canvas wider than the screen: you move from one section to the next, and the giant title glides more slowly than the content. To get it, copy `metro8-panorama.js` and load it the same way:

```html
<script src="metro8/metro8-panorama.js"></script>

<main class="m8-panorama">
  <h1 class="m8-panorama-title">videos</h1>
  <div class="m8-panorama-sections">
    <section class="m8-panorama-section">…</section>
  </div>
</main>
```

The [Panorama guide](design-system/components/Panorama/README.md) has the details.

## Examples

```html
<div class="m8-tiles">
  <button class="m8-tile m8-tile-wide m8-teal">
    <span class="m8-icon m8-icon-mail"></span>
    <span class="m8-tile-name">Mail</span>
    <span class="m8-tile-badge">12</span>
  </button>
  <button class="m8-tile m8-orange">
    <div class="m8-tile-content">
      <p class="m8-tile-head">Title</p>
      <p>Line 1</p>
      <p>Line 2</p>
    </div>
  </button>
</div>

<button class="m8-button m8-button-accent">Save</button>

<label class="m8-toggle">
  <span class="m8-toggle-header">Wi-Fi</span>
  <input type="checkbox" role="switch">
  <span class="m8-toggle-value" data-on="On" data-off="Off"></span>
</label>
```

## Library or design system?

Both have the same components and class names. Load one or the other, not both.

- **`metro8.css`** is enough for most projects: a single file. Turn on the light theme with the `m8-light` class, or `data-theme="light"` on the same element as `m8`.
- **`design-system/`** keeps the variables (`tokens.css`, `tokens.json`) apart from the components (`components/bundle.css`). Choose the theme with `data-theme="dark"` or `data-theme="light"`. Use it to feed the values into other tools, or to read the usage rules.

## Measurements and where they come from

| Element | Value | Source |
|---|---|---|
| Grid | 20 px unit, 5 px sub-unit | Docs |
| Page title | baseline at 100 px, 120 px left margin | Docs |
| Content | 140 px from the top, 80 px between groups | Docs |
| Page header text | 42 pt Light, line height 1.1429 | WinJS |
| Subheader | 20 pt Light, line height 1.2 | WinJS |
| Strong / body / default | 11 pt Semibold / Regular / Semilight, line height 1.3636 | WinJS |
| Caption | 9 pt Regular, line height 1.6667 | WinJS |
| Letter spacing | 0.02 em | WinJS |
| Tiles | 70 × 70, 150 × 150, 310 × 150, 310 × 310 px | Docs |
| Gap between tiles | 10 px | Docs, measured |
| Tile text | 11 pt Semilight, 20 pt Light heading, 20 px left margin | Measured |
| Baselines inside a tile | 40, 60, 80, 100 px | Measured |
| Large number on a tile | 62 pt Light | Measured |
| Tile name | 11 pt Regular, 20 px from the edge | Measured |
| Button | 90 × 32 px minimum, 2 px border | WinJS |
| Text field | 280 × 32 px | WinJS |
| Checkbox / radio | 21 px / 23 px | WinJS |
| Toggle switch | 50 × 19 px track, 12 × 19 px thumb | WinJS |
| Slider | 11 px track and thumb | WinJS |
| Back button | 41 px | WinJS |
| App bar command | 100 × 80 px, 40 px ring | WinJS |
| Flyout | 70 to 510 px wide, 25/20/20/20 padding | WinJS |
| Menu item | 40 px | WinJS |
| Settings pane | 346 px, 646 px when wide | WinJS, docs |
| Animations | original curves, durations, delays and distances | WinJS |
| Loading dots | 3.917 s cycle (bar), 4.305 s (ring), original keyframes | Docs, WinUI |
| Scroll bar | 17 px, 33 px buttons, thumb at least 48 px, hidden after 3 s | Docs |
| 20 accent colors | official Windows Phone 8 table | Docs |

- **WinJS**: Microsoft's style sheet, version 3.0.1, [winjs/winjs](https://github.com/winjs/winjs)
- **WinUI**: Microsoft's code, `winui2/main` branch, [microsoft/microsoft-ui-xaml](https://github.com/microsoft/microsoft-ui-xaml)
- **Docs**: Microsoft Learn
  - [ProgressBar styles and templates](https://learn.microsoft.com/en-us/previous-versions/windows/apps/jj709923(v=win.10))
  - [Laying out an app page](https://learn.microsoft.com/en-us/previous-versions/windows/apps/hh872191(v=win.10))
  - [The tile template catalog](https://learn.microsoft.com/en-us/previous-versions/windows/apps/hh761491(v=win.10))
  - [Tile and tile notification overview](https://learn.microsoft.com/en-us/previous-versions/windows/apps/hh779724(v=win.10))
  - [ScrollBar styles and templates](https://learn.microsoft.com/en-us/previous-versions/windows/apps/jj710190(v=win.10))
  - [ScrollViewer styles and templates](https://learn.microsoft.com/en-us/previous-versions/windows/apps/jj709927(v=win.10))
  - [Using animations in your app](https://learn.microsoft.com/en-us/previous-versions/windows/apps/dn127042(v=win.10))
  - [Themes for Windows Phone](https://learn.microsoft.com/en-us/previous-versions/windows/apps/ff402557(v=vs.105))
- **Measured**: read pixel by pixel from the images on those pages

The comments in `metro8.css` also note where each value comes from.

## Animations

Menus, flyouts, the settings pane and the app bar animate by themselves when they open and close, using the HTML `popover` attribute. A flyout that opens below its button takes the `m8-below` class; to the sides, `m8-left` or `m8-right`.

| Class | Effect | Duration | WinJS function |
|---|---|---|---|
| `m8-anim-fade-in` / `-out` | fade | 250 / 167 ms | fadeIn / fadeOut |
| `m8-anim-cross-in` | cross-fade, incoming | 167 ms | crossFade |
| `m8-anim-enter-page` | page entrance, 100 px, 83 ms delay per item | 1000 ms | enterPage |
| `m8-anim-enter-content` | content entrance, 40 px | 550 ms | enterContent |
| `m8-anim-exit` | page or content exit | 117 ms | exitPage / exitContent |
| `m8-anim-popup` / `-out` | popup, 50 px | 367 / 83 ms | showPopup / hidePopup |
| `m8-anim-panel` / `-out` | side pane | 550 ms | showPanel / hidePanel |
| `m8-anim-edge` / `-out` | bar at the screen edge | 367 ms | showEdgeUI / hideEdgeUI |
| `m8-anim-add` / `-remove` | adding to and removing from a list | 120 ms | createAddToListAnimation, createDeleteFromListAnimation |
| `m8-anim-badge` | badge, 24 px | 1333 ms | updateBadge |
| `m8-anim-turnstile`, `-out`, `-back`, `-back-out` | turnstile, 50 ms delay per item | 300 / 128 ms | turnstile… |
| `m8-anim-slide-up` / `-down` | vertical slide, 200 px | 350 / 250 ms | slideUp / slideDown |
| `m8-anim-slide-left-in`, `-left-out`, `-right-in`, `-right-out` | pivot tabs | 350 ms | slideLeftIn… |
| `m8-anim-continuum`, `-root`, `-item`, `-out`, `-item-out`, `-back`, `-back-item`, `-back-out` | continuum | 120 to 350 ms | continuum… |

To stagger a series of items, give each one its rank: `style="--m8-i: 2"`.

## Limitations

**Left for you to write in JavaScript**
- placing a menu next to its button, switching pivot tabs, selecting items in a list;
- animations that need to measure elements: list reordering, expand and collapse, swipe, pivot header scrolling, drag and drop in a grid.

**Reconstructed, because Microsoft does not publish the value** (marked `[Recons.]` in the CSS)
- the inner drawing of checkboxes and radio buttons;
- the position of the 4 px touch indicator, placed against the edge;
- the message dialog layout;
- the flip of the tile that opens a page, and the return to the start screen;
- the flight of the title in the continuum transition, prompted by the [Continuum](https://continuum-theme.netlify.app/) theme;
- the icon size on tiles, and how long each side of a live tile stays visible.

**Taken from other sources**
- the slow drift of the loading dots, after [MahApps.Metro](https://github.com/MahApps/MahApps.Metro);
- the eight tile gradients, published by third parties and then compared with an official screenshot: seven match within 2 RGB levels, and dark purple could only be checked on its dark side.

**Contrast.** Some original colors are too light for small white text: the light side of the teal, blue, orange and green tiles, and accents such as lime, amber or yellow. They are kept as they were.

**Font.** Segoe UI belongs to Microsoft and cannot be redistributed. It is used where it is installed (Windows). Elsewhere Selawik takes over: a free Microsoft font with the same widths and slightly different letter shapes.

**Browsers.** Chrome and Edge 121+, Safari 17.5+, Firefox 125+. Only Chromium has been tested. The closing fade of menus needs Chrome 117+, Safari 18+ or Firefox 129+; without it, they close at once. In Safari, text in Selawik may shift by about 1 px. In Firefox, without `metro8-scroll.js`, only the colors of the scroll bar change.

## Changing the library

Edit `metro8.css`, then rebuild the minified version:

```sh
npx esbuild metro8.css --minify --outfile=metro8.min.css --allow-overwrite
```

The documentation site is built from the README and the guides in `design-system/`. After changing one of them, rebuild it (Node 18 or later):

```sh
node docs/build.mjs
```

## Licenses

The code in this project is under the [MIT license](LICENSE), except for these parts, which keep their own:

| Part | Holder | License |
|---|---|---|
| Measurements, colors, animations and icons adapted from WinJS 3.0.1 | Microsoft Open Technologies, Inc. | [Apache 2.0](licenses/WinJS-Apache-2.0.txt) |
| Loading dots keyframes, adapted from WinUI | Microsoft Corporation | [MIT](licenses/WinUI-MIT.txt) |
| Selawik font | Microsoft Corporation | [SIL OFL 1.1](fonts/LICENSE-Selawik-OFL.txt) |

Changes from WinJS: rewritten as standalone CSS, classes renamed, icon font converted to WOFF2.

This is an independent, unofficial project with no connection to Microsoft. Windows, Segoe and Selawik are trademarks of Microsoft.
