# AppLaunch

[English](README.md) · **Français**

Ouvre une page depuis sa tuile : la tuile se retourne, grandit et montre son logo, puis la page entre.

## À fournir

- Le script facultatif [`metro8-launch.js`](../../../metro8-launch.js), chargé dans `<head>` après la feuille de style, sans `defer`.
- Pour une page dans le même document : `data-m8-launch` avec l'identifiant d'un `m8-app`, masqué par `hidden`.
- Pour une autre page HTML : un lien `m8-tile` avec `data-m8-launch` seul. Cette page charge aussi le script.
- `data-m8-home` sur le bouton qui ramène à l'accueil.
- Au besoin, `data-m8-logo` pour choisir une autre icône et `data-m8-color` pour un autre fond.

```html
<script src="metro8-launch.js"></script>

<button class="m8-tile m8-teal" data-m8-launch="courrier">
  <span class="m8-icon m8-icon-mail"></span>
  <span class="m8-tile-name">Courrier</span>
</button>
<a class="m8-tile m8-blue" href="aide.html" data-m8-launch>…</a>

<section class="m8-app" id="courrier" hidden>
  <div class="m8-page">
    <button class="m8-back" data-m8-home aria-label="Retour à l'accueil"></button>
    <h1 class="m8-page-header">Courrier</h1>
    <div class="m8-groups">…</div>
  </div>
</section>
```

## Règles

- Réserver cette animation à l'écran d'accueil. Entre deux pages d'une application, utiliser `m8-anim-exit` puis `m8-anim-enter-page`.
- Le logo de l'écran de démarrage est celui de la tuile ; sans icône, son nom s'affiche. Il tient dans 620 × 300 px, au centre.
- La page entre bloc par bloc : le titre, puis chaque groupe. `data-m8-enter` désigne d'autres blocs.
- Le bouton Précédent du navigateur ramène aussi à l'accueil.
- Si la personne a réduit les animations, la page s'ouvre directement.
- Retournement reconstitué : Microsoft décrit cette animation sans en publier les valeurs. Le fondu et l'entrée de la page sont ceux de WinJS.
