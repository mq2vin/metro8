# LiveTile

**Français** · [English](README.en.md)

Contenu d'une tuile : textes, grand chiffre, image ou deux faces qui défilent.

## À fournir

- Un bloc `m8-tile-content` avec une première ligne `m8-tile-head` (facultative) et jusqu'à 3 lignes (150 px) ou 9 lignes (310 px).
- Pour un chiffre : `m8-tile-block` et sa légende `m8-tile-block-label`.
- Pour une image : `m8-tile-image` (pleine), `m8-tile-thumb` (vignette) ou `m8-tile-banner` (bandeau).
- Pour une tuile animée : `m8-tile-peek` contenant deux `m8-tile-face`.

```html
<button class="m8-tile m8-tile-wide m8-teal">
  <span class="m8-tile-peek">
    <span class="m8-tile-face"><span class="m8-icon m8-icon-mail"></span></span>
    <span class="m8-tile-face">
      <span class="m8-tile-content">
        <span class="m8-tile-head">Camille Roux</span>
        <span>Compte rendu de lundi</span>
      </span>
    </span>
  </span>
  <span class="m8-tile-name">Courrier</span>
</button>
```

## Règles

- Le texte tient sur une ligne et se coupe par des points de suspension ; `m8-wrap` l'autorise à passer à la ligne.
- Mettre dans la tuile l'information elle-même (le titre du message), pas une invitation à ouvrir.
- Si le contenu bouge, garder le nom ou le logo fixe en bas à gauche.
- L'animation s'arrête d'elle-même quand la personne réduit les animations : la première face doit suffire.
