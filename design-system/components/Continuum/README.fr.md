# Continuum

[English](README.md) · **Français**

Passe d'un titre de liste à sa page : tout pivote et s'efface, le titre s'envole et devient celui de la page.

## À fournir

- Le script facultatif [`metro8-continuum.js`](../../../metro8-continuum.js), chargé dans `<head>` après la feuille de style, sans `defer`.
- Une liste `m8-entries` d'éléments `m8-entry` : un titre `m8-entry-title`, au besoin une date `m8-entry-meta`, puis le résumé.
- Pour une page dans le même document : `data-m8-continuum` avec l'identifiant d'un `m8-app` masqué par `hidden`. Son titre est le `m8-page-header`.
- Pour une autre page HTML : un lien avec `data-m8-continuum` seul. Cette page charge aussi le script.
- `data-m8-return` sur le bouton qui ramène à la liste.

```html
<script src="metro8-continuum.js"></script>

<div class="m8-entries">
  <button class="m8-entry" data-m8-continuum="velos">
    <span class="m8-entry-title">Des vélos sur la voie ferrée</span>
    <span class="m8-entry-meta">Mercredi</span>
    Vingt kilomètres sans voiture.
  </button>
</div>

<section class="m8-app" id="velos" hidden>
  <div class="m8-page">
    <button class="m8-back" data-m8-return aria-label="Retour"></button>
    <h1 class="m8-page-header">Des vélos sur la voie ferrée</h1>
    <div class="m8-groups">…</div>
  </div>
</section>
```

## Règles

- Garder le même texte dans la liste et dans le titre de la page : c'est lui qui relie les deux.
- L'utiliser d'une liste vers un détail. De l'écran d'accueil vers une application, préférer `AppLaunch`.
- Les blocs partent et arrivent de haut en bas. `data-m8-turn` en désigne d'autres.
- La flèche et le bouton Précédent du navigateur jouent le mouvement inverse.
- Si la personne a réduit les animations, la page change directement.
- Vol du titre reconstitué : dans WinJS, le titre sort d'une page puis entre dans l'autre. Les pivotements, eux, ont les valeurs de WinJS.
