# Button

**Français** · [English](README.en.md)

Déclenche une action dans la page.

## À fournir

- Un verbe : « Enregistrer », « Tout effacer ».
- `m8-button-accent` pour l'action principale.

```html
<button class="m8-button m8-button-accent">Enregistrer</button>
<button class="m8-button">Annuler</button>
```

## Règles

- Un seul bouton d'accent par écran ou par message.
- 90 × 32 px minimum ; le bouton s'élargit avec son texte, qui reste sur une ligne.
- 20 px entre deux boutons, l'action principale à gauche.
- Pas d'icône dans un bouton : pour une icône, utiliser une commande de `AppBar`.
