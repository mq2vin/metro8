# Flyout

**Français** · [English](README.en.md)

Petite surface temporaire : une confirmation, un réglage, une précision.

## À fournir

- Un `m8-flyout` avec `popover`, ouvert par `popovertarget`.
- Un texte court et au plus une action.

```html
<button class="m8-button" popovertarget="suppr">Supprimer</button>
<div class="m8-flyout" id="suppr" popover>
  <p>Cette photo sera supprimée.</p>
  <button class="m8-button">Supprimer</button>
</div>
```

## Règles

- Toucher à côté le ferme : pas de bouton Annuler.
- Ni titre ni croix.
- Mêmes règles de placement que `Menu`. 510 px de large au plus.
