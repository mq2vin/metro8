# SearchBox

**Français** · [English](README.en.md)

Champ de recherche avec bouton et suggestions.

## À fournir

- Un `<input type="search">` et un `<button>` avec leurs `aria-label`.
- Au besoin une liste `m8-search-results` ; `<mark>` souligne en couleur la partie saisie.

```html
<div class="m8-search">
  <input type="search" placeholder="Rechercher" aria-label="Rechercher">
  <button aria-label="Lancer la recherche"></button>
</div>
```

## Règles

- Cinq suggestions au plus.
- La liste s'affiche quand le champ a le focus ; `aria-selected="true"` marque la suggestion active.
- En haut à droite de la page, aligné sur le titre.
