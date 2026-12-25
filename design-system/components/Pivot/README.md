# Pivot

**Français** · [English](README.en.md)

Onglets en très grand texte pour passer d'une vue à l'autre.

## À fournir

- Des boutons `m8-pivot-header` dans `m8-pivot-headers`, `aria-selected="true"` sur l'actif.
- Le contenu dans `m8-pivot-item`.
- Le changement d'onglet se fait en script.

```html
<div class="m8-pivot-headers" role="tablist">
  <button class="m8-pivot-header" role="tab" aria-selected="true">récents</button>
  <button class="m8-pivot-header" role="tab" aria-selected="false">tous</button>
</div>
```

## Règles

- Titres en minuscules, un ou deux mots, cinq onglets au plus.
- Le contenu entrant prend `m8-anim-slide-left-in` (onglet suivant) ou `m8-anim-slide-right-in` (précédent).
- Les titres peuvent être coupés à droite : c'est ce qui invite à glisser.
