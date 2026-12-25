# FlipView

**Français** · [English](README.en.md)

Fait défiler des images une à une, avec deux flèches.

## À fournir

- Un `m8-flipview` avec une hauteur, l'image courante et deux boutons `m8-flip-prev` et `m8-flip-next` avec `aria-label`.
- Le changement d'image se fait en script.

```html
<div class="m8-flipview">
  <img src="…" alt="…">
  <button class="m8-flip-prev" aria-label="Précédent"></button>
  <button class="m8-flip-next" aria-label="Suivant"></button>
</div>
```

## Règles

- Moins de 10 images ; jusqu'à 25 avec un indicateur de position.
- Les flèches restent sur l'image, sans fond de page derrière.
