# ScrollBar

[English](README.md) · **Français**

Barre de défilement de Windows 8, invisible au repos.

## À fournir

- Rien pour la page et les zones de la bibliothèque : écran d'accueil, hub, panneau, menus, flyouts, suggestions, zone de texte.
- `m8-scroll` sur toute autre zone qui défile.
- `m8-no-scrollbar` pour masquer complètement une barre.
- Le script facultatif [`metro8-scroll.js`](../../../metro8-scroll.js) pour le comportement exact de Windows 8.

```html
<script src="metro8-scroll.js" defer></script>
<div class="m8-scroll" style="height: 300px">…</div>
```

## Règles

- Avec le script : la barre apparaît par-dessus le contenu quand la souris bouge, puis s'efface au bout de 3 secondes. Au doigt, un repère de 4 px s'efface au bout de 0,5 seconde.
- Sans le script : la barre du navigateur prend ces mesures et se montre quand la souris est dans la zone. Ses 17 px restent réservés.
- Faire défiler une page dans un seul sens, et ne pas mettre une zone qui défile dans une autre qui va dans le même sens.
- Laisser un élément coupé au bord : c'est lui qui annonce la suite, pas la barre.
- Garder `m8-no-scrollbar` pour les zones que l'on peut parcourir autrement, avec des boutons par exemple.
