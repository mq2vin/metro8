# Slider

**Français** · [English](README.en.md)

Choisit une valeur approximative sur une plage.

## À fournir

- `<input type="range" class="m8-slider">` et une étiquette.

```html
<label class="m8-label" for="vol">Volume</label>
<input type="range" class="m8-slider" id="vol" value="60">
```

## Règles

- Pour quatre valeurs ou plus. Pour une valeur exacte, utiliser un champ.
- Piste et poignée carrée de 11 px ; la zone tactile en fait 60.
- Appliquer la valeur pendant le glissement, pas après.
