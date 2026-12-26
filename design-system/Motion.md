# Motion

**English** · [Lire en français](Mouvement.md)

Motion explains where an element comes from and where it goes. Shared curve: `m8-ease`. To stagger a series, give each element its rank: `style="--m8-i: 2"`.

## Everyday use

| Class | When | Duration |
|---|---|---|
| `m8-anim-enter-page` | a page opens: title, then groups, 83 ms apart, 100 px | 1000 ms |
| `m8-anim-enter-content` | one piece of content replaces another, 40 px | 550 ms |
| `m8-anim-exit` | a page or some content leaves | 117 ms |
| `m8-anim-fade-in`, `m8-anim-fade-out` | an element appears or disappears in place | 250, 167 ms |
| `m8-anim-cross-in` | cross-fade, incoming | 167 ms |
| `m8-anim-add`, `m8-anim-remove` | adding to or removing from a list | 120 ms |
| `m8-anim-badge` | a badge changes | 1333 ms |
| `m8-dragging` | the element is being dragged by hand | 240 ms |

## Surfaces

Menus, flyouts, the settings pane and the app bar animate by themselves with `popover`. These classes cover the other cases.

| Class | When | Duration |
|---|---|---|
| `m8-anim-popup`, `m8-anim-popup-out` | small surface, 50 px from its button | 367, 83 ms |
| `m8-anim-panel`, `m8-anim-panel-out` | side pane, its full width | 550 ms |
| `m8-anim-edge`, `m8-anim-edge-out` | bar at the screen edge, its full height | 367 ms |

## Opening from a tile

With `metro8-launch.js`, see `AppLaunch`.

| Step | Motion | Duration |
|---|---|---|
| Tile | it flips over and grows to fill the screen (reconstructed) | 550 ms |
| Splash screen | it stays, then cross-fades into the page | 250, 167 ms |
| Page | title, then groups, 83 ms apart, 100 px | 1000 ms |
| Back | the page fades, the tiles grow back (reconstructed) | 167, 367 ms |

## From a title to its page

With `metro8-continuum.js`, see `Continuum`.

| Step | Motion | Duration |
|---|---|---|
| Leaving | everything turns away except the chosen title, 50 ms apart | 128 ms |
| Flight | the title grows and moves to the top of the page (reconstructed) | 350 ms |
| Arriving | the rest of the page turns in and settles, 50 ms apart | 300 ms |
| Back | the same in reverse | 128, 250, 300 ms |

## Page changes on a phone

| Class | When | Duration |
|---|---|---|
| `m8-anim-turnstile`, `-out`, `-back`, `-back-out` | going to another page and back, 50 ms apart | 300, 128 ms |
| `m8-anim-slide-up`, `m8-anim-slide-down` | temporary page | 350, 250 ms |
| `m8-anim-slide-left-in`, `-left-out`, `-right-in`, `-right-out` | pivot tabs | 350 ms |
| `m8-anim-continuum`, `-root`, `-item`, `-out`, `-item-out`, `-back`, `-back-item`, `-back-out` | the chosen item becomes the title of the next page | 120 to 350 ms |

## Rules

- One movement at a time: a page comes in or a surface opens, not both.
- What leaves goes quickly and without moving, except a pane or a bar.
- Nothing moves in a loop, except a live tile and a loading indicator.
- When someone turns on reduced motion, everything appears without moving: never rely on motion for essential information.
