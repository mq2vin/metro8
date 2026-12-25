# Rating

**Français** · [English](README.en.md)

Note sur cinq étoiles.

## À fournir

- Cinq `m8-star` ; `m8-user` pour la note donnée, `m8-average` pour la moyenne, `m8-tentative` pendant le choix.
- `role="img"` et la note dans l'`aria-label`.

```html
<div class="m8-rating" role="img" aria-label="Note : 3 sur 5">
  <span class="m8-star m8-user"></span> …
</div>
```

## Règles

- Ne pas mélanger note donnée et moyenne dans la même rangée.
- `m8-small` (14 px) dans une liste.
