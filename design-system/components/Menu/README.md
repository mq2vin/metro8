# Menu

**Français** · [English](README.en.md)

Liste d'actions liée à un bouton.

## À fournir

- Des `<button>` ; `aria-checked` ajoute la coche, `<hr>` sépare deux familles.
- `popover` et `popovertarget` pour l'ouverture et la fermeture.

```html
<button class="m8-button" popovertarget="tri">Trier</button>
<div class="m8-menu" id="tri" popover>
  <button role="menuitemcheckbox" aria-checked="true">Par nom</button>
  <button role="menuitemcheckbox" aria-checked="false">Par date</button>
</div>
```

## Règles

- Six entrées au plus, 40 px chacune.
- Il s'ouvre au-dessus de son bouton ; ajouter `m8-below`, `m8-left` ou `m8-right` s'il s'ouvre ailleurs, pour que le mouvement parte du bouton.
- Positionner le menu en script (`left`, `top`) : 10 px d'écart avec le bouton.
