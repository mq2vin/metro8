# React

[English](React.md) · **Français**

Les 30 composants sont des classes CSS : ils marchent dans React sans adaptation. Pour animer le passage d'une page à l'autre avec React Router, ajoutez `metro8-react.js`.

## Installation

Lancez `npm install @mq2vin/metro8`, puis mettez la classe `m8` sur `<body>`, dans `index.html`.

```jsx
import '@mq2vin/metro8/metro8.min.css';

<button className="m8-button m8-button-accent">Enregistrer</button>
```

Sans npm, copiez dans `src/metro8/`, côte à côte : `metro8.min.css`, `fonts/`, `metro8-react.js`, `metro8-continuum.js` et `metro8-launch.js`. En TypeScript, ajoutez `metro8-react.d.ts`. Importez alors depuis `./metro8/` au lieu de `@mq2vin/metro8/`.

## Du HTML au JSX

Les exemples de cette documentation sont en HTML. Pour les copier dans React :

| HTML | JSX |
|---|---|
| `class="m8-button"` | `className="m8-button"` |
| `for="nom"` | `htmlFor="nom"` |
| `popovertarget="menu"` | `popoverTarget="menu"` (avec React 18, gardez `popovertarget`) |
| `popover` | `popover="auto"` |
| `style="--m8-i: 2"` | `style={{ '--m8-i': 2 }}` (en TypeScript, ajoutez `as React.CSSProperties`) |
| `checked`, `value="60"` | `checked` ou `value` avec `onChange`, sinon `defaultChecked` ou `defaultValue` |

En JSX, un retour à la ligne entre deux boutons ne crée pas d'espace. Rangez-les dans un bloc `display: flex` avec un `gap`.

## Suivre l'état

| Composant | Ce que React donne |
|---|---|
| CheckRadio, ToggleSwitch, Slider, TextField | `checked` ou `value`, et `onChange` |
| Pivot, SelectionList | `aria-selected={actif}` |
| NavBar | `aria-current={actif ? 'page' : undefined}` |
| AppBar, commande à bascule | `aria-pressed={actif}` |
| Rating | la classe `m8-user` sur les premières étoiles |
| Menu, Flyout, SettingsPane | rien : `popoverTarget` les ouvre. Pour fermer depuis le code : `ref.current.hidePopover()` |
| MessageDialog | `ref.current.showModal()` pour l'ouvrir, puis `onClose` pour lire `ref.current.returnValue` |
| Panorama | rien : `import '@mq2vin/metro8/metro8-panorama.js'` suffit, même si React ajoute des sections |
| Animations `m8-anim-…` | une nouvelle `key` sur l'élément rejoue l'animation |

## Changer de page avec React Router

`M8Link` remplace `Link`. Sa classe choisit l'animation : `m8-entry` fait voler le titre, comme Continuum ; `m8-tile` retourne la tuile, comme AppLaunch. `M8Back` est la flèche de retour.

```jsx
import { createRoot } from 'react-dom/client';
import { BrowserRouter, Route, Routes, useParams } from 'react-router';
import '@mq2vin/metro8/metro8.min.css';
import { M8Back, M8Link } from '@mq2vin/metro8/metro8-react.js';

const articles = [
  { id: 'velos', titre: 'Des vélos sur la voie ferrée', texte: 'Vingt kilomètres sans voiture.' },
  { id: 'horloge', titre: "L'horloge du port remarche", texte: 'Elle était arrêtée depuis une tempête.' },
];

function Accueil() {
  return (
    <main className="m8-hub-page">
      <h1 className="m8-page-header">Accueil</h1>
      <div className="m8-hub">
        <section className="m8-hub-section">
          <h2 className="m8-hub-header">À lire</h2>
          <div className="m8-tiles">
            <M8Link className="m8-tile m8-tile-wide m8-red" to="/blog">
              <span className="m8-icon m8-icon-page" aria-hidden="true" />
              <span className="m8-tile-name">Mon blog</span>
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
      <M8Back to="/" aria-label="Retour" />
      <h1 className="m8-page-header">Mon blog</h1>
      <div className="m8-entries">
        {articles.map(a => (
          <M8Link className="m8-entry" to={`/article/${a.id}`} key={a.id}>
            <span className="m8-entry-title">{a.titre}</span>
            {a.texte}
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
      <M8Back to="/blog" aria-label="Retour" />
      <h1 className="m8-page-header">{a.titre}</h1>
      <p>{a.texte}</p>
    </main>
  );
}

createRoot(document.getElementById('root')).render(
  <BrowserRouter>
    <Routes>
      <Route path="/" element={<Accueil />} />
      <Route path="/blog" element={<Blog />} />
      <Route path="/article/:id" element={<Article />} />
    </Routes>
  </BrowserRouter>
);
```

- Chaque page est un élément `m8-page`, `m8-hub-page`, `m8-panorama` ou `m8-start`. La page d'arrivée a un titre `m8-page-header`, avec le même texte que dans la liste.
- La flèche et le bouton Précédent du navigateur jouent le mouvement inverse, et l'on retrouve sa place dans la liste.
- `M8Back` revient à la page d'avant. `to` sert si la personne est arrivée directement sur la page.
- Si la page met du temps à charger, le titre ou l'écran de démarrage l'attend, 5 secondes au plus.
- `M8Link` accepte aussi `state`, `replace`, `ref` et `onClick`. Pour une adresse d'un autre site, prenez un lien `<a>`.
- Si la personne a réduit les animations, la page change directement.

## Sans routeur

`data-m8-continuum` et `data-m8-launch` marchent aussi dans React, à une condition : toutes les pages sont déjà dans le document, cachées par `hidden`. Laissez alors le script les ouvrir et les fermer, sans `useState`. Une page créée au moment du clic bloquerait la liste au retour.

## Limites

- Demande React 18 ou plus et React Router 6.4 ou plus, avec `BrowserRouter` ou `createBrowserRouter`.
- Un `Link` ordinaire et le bouton Suivant du navigateur changent de page sans animation.
- Next.js n'a pas été testé.
- Vérifié dans Chromium avec React 18.3 et 19.3, React Router 6.30, 7.18 et 8.5, et Vite 8.
