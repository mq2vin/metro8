# SelectionList

**Français** · [English](README.en.md)

Grille d'éléments que l'on peut sélectionner.

## À fournir

- Un `m8-list` (`role="listbox"`) et des `m8-item` (`role="option"`).
- `aria-selected`, basculé en script.

```html
<div class="m8-list" role="listbox" aria-multiselectable="true">
  <button class="m8-item" role="option" aria-selected="true">…</button>
</div>
```

## Règles

- Sélection : bordure de 4 px et coin coché, en `m8-accent`.
- Une sélection ouvre `AppBar` avec les actions possibles.
- `m8-tile-gap` entre les éléments. Au-delà de 280 px de côté, régler `--m8-press` à 1 - 7 / taille.
