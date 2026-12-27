# Hub

[English](README.md) · **Français**

Page d'entrée d'une application : un grand titre, puis des sections côte à côte, chacune avec son titre.

## À fournir

- `m8-hub-page` sur la page, avec le titre `m8-page-header`, qui reste en place.
- Un `m8-hub` ; une `m8-hub-section` par thème.
- Un `m8-hub-header` : lien ou bouton s'il mène à une page (un chevron s'ajoute), titre simple sinon.

```html
<main class="m8-hub-page">
  <h1 class="m8-page-header">Vidéothèque</h1>
  <div class="m8-hub">
    <section class="m8-hub-section">
      <h2 class="m8-hub-header">Reprendre</h2>
      <div class="m8-tiles">…</div>
    </section>
    <section class="m8-hub-section">
      <a class="m8-hub-header" href="#">Films</a>
      …
    </section>
  </div>
</main>
```

## Règles

- C'est l'entrée de votre application. StartScreen, lui, imite l'écran d'accueil de Windows, qui lance les applications.
- Montrer du vrai contenu, pas un menu de liens.
- Trois à six sections, la plus importante à gauche.
- Les tuiles se rangent de haut en bas, puis vers la droite : la section a juste la largeur de ses tuiles. Elles prennent 4 rangées de 70 px, ou 6 si la fenêtre fait au moins 700 px de haut ; `--m8-rows` change ce nombre.
- `metro8-scroll.js` fait défiler les sections avec la molette.
- Pour le style de Windows Phone, avec un arrêt sur chaque section, voir Panorama.
