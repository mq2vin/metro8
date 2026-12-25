# PageLayout

**Français** · [English](README.en.md)

Page type : bouton retour, grand titre et contenu calés sur la grille.

## À fournir

- `m8-page` sur le conteneur, `m8-page-header` sur le `<h1>`.
- Un `m8-back` au besoin, puis le contenu.

```html
<div class="m8-page">
  <button class="m8-back" aria-label="Retour"></button>
  <h1 class="m8-page-header">Photos</h1>
  <div class="m8-groups">…</div>
</div>
```

## Règles

- Ligne de base du titre à 100 px du haut, contenu à `m8-content-top`, tout aligné sur `m8-margin-left`.
- Le contenu déborde à droite et défile horizontalement ; la marge gauche large l'annonce.
- `m8-group-gap` entre groupes, `m8-list-gap` entre colonnes de texte, `m8-tile-gap` entre images.
- Pas de cadre ni de trait pour organiser la page : seulement l'alignement, la taille du texte et le vide.
