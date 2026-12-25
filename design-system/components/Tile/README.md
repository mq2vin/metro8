# Tile

**Français** · [English](README.en.md)

Raccourci coloré de l'écran d'accueil, en quatre tailles.

## À fournir

- La taille : rien (150 × 150), `m8-tile-small` (70), `m8-tile-wide` (310 × 150) ou `m8-tile-large` (310 × 310).
- Une couleur parmi `m8-teal`, `m8-blue`, `m8-purple`, `m8-dark-purple`, `m8-red`, `m8-orange`, `m8-green`, `m8-sky-blue`, ou un accent `m8-accent-…` pour un aplat sans dégradé.
- Une icône, un nom, et au besoin un badge de 1 à 99 (`99+` au-delà).
- Un conteneur `m8-tiles` : grille de pas `m8-tile-small`, `--m8-columns` cases de large (8 par défaut).

```html
<div class="m8-tiles">
  <button class="m8-tile m8-tile-wide m8-teal">
    <span class="m8-icon m8-icon-mail"></span>
    <span class="m8-tile-name">Courrier</span>
    <span class="m8-tile-badge">12</span>
  </button>
</div>
```

## Règles

- Espacer les tuiles de `m8-tile-gap`, jamais plus, jamais moins.
- Une petite tuile n'a pas de nom visible : lui donner un `aria-label`.
- Varier les couleurs entre voisines, mais garder la même couleur pour une même application.
- Pas d'ombre, pas d'arrondi, pas de bordure ajoutée : le dégradé et le liseré `m8-tile-edge` suffisent.
