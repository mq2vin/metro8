# AppBar

**Français** · [English](README.en.md)

Barre de commandes rondes en bas de l'écran, pour les actions sur le contenu.

## À fournir

- Deux `<div>` : les commandes de la sélection à gauche, celles de la page à droite.
- Pour chaque commande : une icône et un libellé court.
- `aria-pressed` pour une commande à deux états, `<hr class="m8-command-separator">` pour séparer.
- `popover` pour l'ouvrir et la fermer avec son animation, `m8-top` ou `m8-bottom` pour la fixer.

```html
<div class="m8-appbar m8-bottom">
  <div>
    <button class="m8-command"><span class="m8-icon m8-icon-edit"></span><span class="m8-command-label">Modifier</span></button>
  </div>
  <div>
    <button class="m8-command"><span class="m8-icon m8-icon-add"></span><span class="m8-command-label">Ajouter</span></button>
  </div>
</div>
```

## Règles

- Dix commandes au plus ; au-delà, les regrouper dans un `Menu`.
- Moins de 700 px de large : `m8-reduced` masque les libellés, qui passent en `aria-label`.
- Ne pas y mettre l'action principale d'un formulaire : c'est le rôle de `Button`.
