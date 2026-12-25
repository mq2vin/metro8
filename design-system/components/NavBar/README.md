# NavBar

**Français** · [English](README.en.md)

Commandes de navigation de 210 × 50 px, en haut de l'écran.

## À fournir

- Un `<nav>` avec `aria-label`.
- Des liens ou boutons `m8-nav-command` avec icône ; `aria-current="page"` sur la page affichée.

```html
<nav class="m8-navbar" aria-label="Sections">
  <a class="m8-nav-command" href="#" aria-current="page"><span class="m8-icon m8-icon-home"></span>Accueil</a>
</nav>
```

## Règles

- Des destinations seulement ; les actions vont dans `AppBar`.
- Un mot par commande.
