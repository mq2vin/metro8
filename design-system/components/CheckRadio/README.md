# CheckRadio

**Français** · [English](README.en.md)

Case à cocher et bouton radio, avec leur texte.

## À fournir

- Un `<label class="m8-check">` qui contient l'`<input>` puis le texte.

```html
<label class="m8-check"><input type="checkbox" checked>Recevoir les alertes</label>
<label class="m8-check"><input type="radio" name="unite">Celsius</label>
```

## Règles

- Cases : choix indépendants. Radios : un seul choix, de 2 à 7 options.
- Effet immédiat, sans bouton Enregistrer : préférer `ToggleSwitch`.
- Une option par ligne.
