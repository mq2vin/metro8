# TextField

**Français** · [English](README.en.md)

Champ de texte, zone de texte et liste déroulante.

## À fournir

- Un `<label class="m8-label">` au-dessus du champ.
- `m8-input`, `m8-textarea` ou `m8-select` sur l'élément natif.
- `m8-picker` autour de plusieurs listes pour une date ou une heure.

```html
<label class="m8-label" for="nom">Nom</label>
<input class="m8-input" id="nom" placeholder="Camille Roux">
```

## Règles

- Champs clairs dans les deux thèmes, texte noir (`m8-field-fg`).
- Le texte d'exemple ne remplace pas l'étiquette.
- En erreur, le contour `m8-field-invalid` s'accompagne d'un message en `m8-type-xx-small` sous le champ.
- Moins de 8 choix : préférer des boutons radio.
