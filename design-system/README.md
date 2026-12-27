# Metro 8, the design system

**English** · [Lire en français](README.fr.md)

Tiles, a 20 px grid, and text for everything else.

Metro 8 follows the visual language of Windows 8: flat color, square corners, large thin text, quick motion. It is meant for full-screen apps and sites, in a dark or light theme.

The previews (`preview.html`) and the notes in `tokens.json` are in French.

## Voice and content

- **Short, plain words.** A noun for a tile ("Mail", "Weather"), a verb for an action ("Save", "Clear all").
- **Capitalize the first word only**: "Clear all", never "Clear All". Never set text in all capitals.
- **Pivot headers are lowercase**: "recent", "all", "favorites".
- **Show the information, not the way to it.** A tile says "Monday's meeting notes", not "1 new message".
- **A message says what is happening, then what to do**: "No connection", "Check your network, then try again."
- No emoji, no exclamation marks.

## Visual foundations

### Principle
Content replaces decoration. Alignment, text size and empty space organize a page: no frames, no rules, no shadows, no rounded corners, and no gradients outside tiles.

### Color
- Two themes, `dark` (the default) and `light`, set with `data-theme` on the page or on part of it.
- Text is always `m8-fg` on `m8-bg`. Hierarchy comes from size and weight, not from in-between grays.
- **One accent per app**, `m8-accent`: main button, selection, switches, progress. To replace the original purple, add an `m8-accent-…` class to the root (20 colors). Text on top of it uses `m8-on-accent`.
- **Tile colors are for the start screen only.** Each one goes from dark (`m8-teal-from`) to light (`m8-teal-to`), left to right. Screen background: `m8-start-bg`.
- A pressed element inverts: `m8-fg` background, `m8-fg-inverse` text.
- **Watch the contrast.** Several original colors are too light for small white text: the light side of the teal, blue, orange and green tiles, and accents such as `m8-accent-lime`, `m8-accent-amber` or `m8-accent-yellow`. Their note in `tokens.json` gives the exact ratio.

### Typography
- Segoe UI in five weights: Light (200), Semilight (300), Regular (400), Semibold (600), Bold (700). On a device without it, Selawik takes over with the same widths.
- **Few sizes, far apart**: `m8-type-xx-large` (page title), `m8-type-x-large` (group title), then a single text size in three weights, `m8-type-large`, `m8-type-medium` and `m8-type-small`. `m8-type-xx-small` is for captions.
- Default text is `m8-type-small`, in Semilight. The larger the text, the thinner it gets.
- Always left-aligned. Never centered, except in a button.

### Grid and spacing
- The unit is `m8-unit` (20 px), divided into `m8-subunit` (5 px).
- Title and content start at `m8-margin-left` (120 px). The title baseline sits at 100 px, the content at `m8-content-top` (140 px).
- `m8-tile-gap` (10 px) between images or tiles, `m8-unit` between list rows, `m8-list-gap` (40 px) between columns, `m8-group-gap` (80 px) between groups.
- A page with a lot of content scrolls **horizontally**. On a phone it scrolls vertically and `m8-margin-left` becomes 20 px.
- A page scrolls in one direction only. The bar is invisible at rest: see `ScrollBar`.

### Shape
- `m8-radius` is 0. The only round shapes are true circles (`m8-radius-round`): back button, app bar commands, radio buttons.
- 2 px borders on controls and floating surfaces. No shadows.

### States
- Hover: a light veil, or a 3 px outline (`m8-item-hover`) on a tile or list item.
- Pressed: inverted colors, or a 2.5% shrink (7 px at most) on a tile.
- Keyboard focus: a 1 px dotted outline in `m8-fg`, or a solid 2 px one on a tile.
- Disabled: `m8-fg-disabled`.

### Motion
Everything comes in fast and settles gently: the `m8-ease` curve, a short move, a slight fade. What leaves disappears faster than what arrives. See [Motion](Motion.md).

## Icons

- A font of 196 solid, single-color icons: the `m8-icon` class, then `m8-icon-mail`, `m8-icon-settings`… The [Icon preview](components/Icon/preview.html) lists them all.
- An icon takes the color of the text. In an app bar command it is circled; on a tile it is large (64 px) and white.
- Always pair an icon with a word, visible or in an `aria-label`.
- This system has no logo: write the app name as text, in `m8-type-xx-large`.

## Components

Each folder holds a guide (`README.md`) and a preview to open in a browser (`preview.html`).

| Family | Component | Purpose |
|---|---|---|
| Foundations | [Icon](components/Icon/README.md) | Font of 196 single-color icons. |
| Foundations | [Motion](components/Motion/README.md) | Animation classes, to replay in the preview. |
| Tiles | [AppLaunch](components/AppLaunch/README.md) | Opens a page from its tile: the tile flips over, grows and shows its logo, then the page comes in. |
| Tiles | [LiveTile](components/LiveTile/README.md) | Content of a tile: text, a large number, an image, or two sides that scroll. |
| Tiles | [StartScreen](components/StartScreen/README.md) | Start screen: a title and groups of tiles that scroll horizontally. |
| Tiles | [Tile](components/Tile/README.md) | Colored shortcut on the start screen, in four sizes. |
| Actions | [AppBar](components/AppBar/README.md) | Bar of round commands at the bottom of the screen, for actions on the content. |
| Actions | [BackButton](components/BackButton/README.md) | A 41 px circle that goes back to the previous page. |
| Actions | [Button](components/Button/README.md) | Triggers an action on the page. |
| Actions | [Menu](components/Menu/README.md) | List of actions tied to a button. |
| Input | [CheckRadio](components/CheckRadio/README.md) | Checkbox and radio button, with their text. |
| Input | [SearchBox](components/SearchBox/README.md) | Search field with a button and suggestions. |
| Input | [Slider](components/Slider/README.md) | Picks an approximate value in a range. |
| Input | [TextField](components/TextField/README.md) | Text field, text area and drop-down list. |
| Input | [ToggleSwitch](components/ToggleSwitch/README.md) | Turns a setting on or off, with immediate effect. |
| Navigation | [Continuum](components/Continuum/README.md) | Goes from a title in a list to its page: everything turns away, and the title flies up to become the page's own. |
| Navigation | [FlipView](components/FlipView/README.md) | Shows images one at a time, with two arrows. |
| Navigation | [Hub](components/Hub/README.md) | The entry page of an app: a large title, then sections side by side, each with its own heading. |
| Navigation | [Panorama](components/Panorama/README.md) | The Hub, the Windows Phone way: a giant title that glides slowly and a clean stop on each section. |
| Navigation | [NavBar](components/NavBar/README.md) | Navigation commands of 210 × 50 px, at the top of the screen. |
| Navigation | [PageLayout](components/PageLayout/README.md) | Standard page: back button, large title and content set on the grid. |
| Navigation | [Pivot](components/Pivot/README.md) | Tabs in very large text to move from one view to another. |
| Navigation | [ScrollBar](components/ScrollBar/README.md) | The Windows 8 scroll bar, invisible at rest. |
| Navigation | [SelectionList](components/SelectionList/README.md) | Grid of items that can be selected. |
| Surfaces | [Flyout](components/Flyout/README.md) | Small temporary surface: a confirmation, a setting, a detail. |
| Surfaces | [MessageDialog](components/MessageDialog/README.md) | Interrupts the person for a decision or a blocking error. |
| Surfaces | [SettingsPane](components/SettingsPane/README.md) | Settings pane that slides in from the right edge. |
| Surfaces | [Tooltip](components/Tooltip/README.md) | Explains an element's purpose on hover or focus. |
| Status | [Progress](components/Progress/README.md) | Bar, dots and ring to show a wait. |
| Status | [Rating](components/Rating/README.md) | Rating out of five stars. |

Exact sizes: [Measurements](Measurements.md). Animations: [Motion](Motion.md).

## Using it

1. Load `tokens.css` (the variables from `tokens.json`), then `components/bundle.css`. Without the variables, components have no color and no font.
2. Put `class="m8"` on the root and `data-theme="dark"` or `"light"` on the page. To change the theme in one part of the page: `class="m8" data-theme="light"`.
3. Write the component HTML exactly as its guide shows. Everything is CSS: no React components. Three optional scripts: [`metro8-scroll.js`](../metro8-scroll.js) for the scroll bar, [`metro8-launch.js`](../metro8-launch.js) to open a page from its tile, [`metro8-continuum.js`](../metro8-continuum.js) to go from a title to its page. In a React project, follow the [React guide](../docs/React.md).
4. Menus, flyouts, the settings pane and the app bar open with the HTML `popover` attribute and animate by themselves.
5. Left for you to script: placing a menu next to its button, switching pivot tabs, selecting items in a list, moving between images.

Windows 8 purple, tiles and Segoe UI strongly suggest Microsoft: do not add the Windows logo, and do not present an app as a Microsoft product.

Licenses: measurements and icons adapted from WinJS (Apache 2.0), loading dots from WinUI (MIT), Selawik (SIL OFL 1.1). The full texts are in [`licenses/`](../licenses) and [`fonts/`](fonts/LICENSE-Selawik-OFL.txt).
