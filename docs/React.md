# React

**English** · [Lire en français](React.fr.md)

The 30 components are CSS classes: they work in React as they are. To animate the move from one page to another with React Router, add `metro8-react.js`.

## Installation

Run `npm install @mq2vin/metro8`, then put the class `m8` on `<body>`, in `index.html`.

```jsx
import '@mq2vin/metro8/metro8.min.css';

<button className="m8-button m8-button-accent">Save</button>
```

Without npm, copy into `src/metro8/`, side by side: `metro8.min.css`, `fonts/`, `metro8-react.js`, `metro8-continuum.js` and `metro8-launch.js`. With TypeScript, add `metro8-react.d.ts`. Then import from `./metro8/` instead of `@mq2vin/metro8/`.

## From HTML to JSX

The examples in this documentation are in HTML. To copy them into React:

| HTML | JSX |
|---|---|
| `class="m8-button"` | `className="m8-button"` |
| `for="name"` | `htmlFor="name"` |
| `popovertarget="menu"` | `popoverTarget="menu"` (with React 18, keep `popovertarget`) |
| `popover` | `popover="auto"` |
| `style="--m8-i: 2"` | `style={{ '--m8-i': 2 }}` (with TypeScript, add `as React.CSSProperties`) |
| `checked`, `value="60"` | `checked` or `value` with `onChange`, otherwise `defaultChecked` or `defaultValue` |

In JSX, a line break between two buttons does not create a space. Put them in a `display: flex` block with a `gap`.

## Following the state

| Component | What React provides |
|---|---|
| CheckRadio, ToggleSwitch, Slider, TextField | `checked` or `value`, and `onChange` |
| Pivot, SelectionList | `aria-selected={active}` |
| NavBar | `aria-current={active ? 'page' : undefined}` |
| AppBar, toggle command | `aria-pressed={active}` |
| Rating | the class `m8-user` on the first stars |
| Menu, Flyout, SettingsPane | nothing: `popoverTarget` opens them. To close from code: `ref.current.hidePopover()` |
| MessageDialog | `ref.current.showModal()` to open it, then `onClose` to read `ref.current.returnValue` |
| Panorama | nothing: `import '@mq2vin/metro8/metro8-panorama.js'` is enough, even if React adds sections |
| `m8-anim-…` animations | a new `key` on the element replays the animation |

## Changing pages with React Router

`M8Link` replaces `Link`. Its class picks the animation: `m8-entry` makes the title fly, like Continuum; `m8-tile` flips the tile, like AppLaunch. `M8Back` is the back arrow.

```jsx
import { createRoot } from 'react-dom/client';
import { BrowserRouter, Route, Routes, useParams } from 'react-router';
import '@mq2vin/metro8/metro8.min.css';
import { M8Back, M8Link } from '@mq2vin/metro8/metro8-react.js';

const articles = [
  { id: 'bikes', title: 'Bikes on the old railway line', text: 'Twenty kilometers without a car.' },
  { id: 'clock', title: 'The harbor clock runs again', text: 'It had been stopped since a storm.' },
];

function Home() {
  return (
    <main className="m8-hub-page">
      <h1 className="m8-page-header">Home</h1>
      <div className="m8-hub">
        <section className="m8-hub-section">
          <h2 className="m8-hub-header">To read</h2>
          <div className="m8-tiles">
            <M8Link className="m8-tile m8-tile-wide m8-red" to="/blog">
              <span className="m8-icon m8-icon-page" aria-hidden="true" />
              <span className="m8-tile-name">My blog</span>
            </M8Link>
          </div>
        </section>
      </div>
    </main>
  );
}

function Blog() {
  return (
    <main className="m8-page">
      <M8Back to="/" aria-label="Back" />
      <h1 className="m8-page-header">My blog</h1>
      <div className="m8-entries">
        {articles.map(a => (
          <M8Link className="m8-entry" to={`/article/${a.id}`} key={a.id}>
            <span className="m8-entry-title">{a.title}</span>
            {a.text}
          </M8Link>
        ))}
      </div>
    </main>
  );
}

function Article() {
  const { id } = useParams();
  const a = articles.find(x => x.id === id);
  return (
    <main className="m8-page">
      <M8Back to="/blog" aria-label="Back" />
      <h1 className="m8-page-header">{a.title}</h1>
      <p>{a.text}</p>
    </main>
  );
}

createRoot(document.getElementById('root')).render(
  <BrowserRouter>
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/blog" element={<Blog />} />
      <Route path="/article/:id" element={<Article />} />
    </Routes>
  </BrowserRouter>
);
```

- Each page is an `m8-page`, `m8-hub-page`, `m8-panorama` or `m8-start` element. The page you arrive on has an `m8-page-header` title, with the same text as in the list.
- The arrow and the browser's Back button play the reverse motion, and you find your place in the list again.
- `M8Back` returns to the previous page. `to` is used when the person came straight to this page.
- If the page takes time to load, the title or the splash screen waits for it, up to 5 seconds.
- `M8Link` also accepts `state`, `replace`, `ref` and `onClick`. For an address on another site, use an `<a>` link.
- If the person has reduced motion, the page changes directly.

## Without a router

`data-m8-continuum` and `data-m8-launch` also work in React, on one condition: every page is already in the document, hidden with `hidden`. Let the script open and close them, without `useState`. A page created on click would block the list on the way back.

## Limitations

- Needs React 18 or later and React Router 6.4 or later, with `BrowserRouter` or `createBrowserRouter`.
- An ordinary `Link` and the browser's Forward button change pages without animation.
- Next.js has not been tested.
- Checked in Chromium with React 18.3 and 19.3, React Router 6.30, 7.18 and 8.5, and Vite 8.
