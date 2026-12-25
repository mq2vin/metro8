# Progress

**Français** · [English](README.en.md)

Barre, points et anneau pour montrer une attente.

## À fournir

- Durée connue : `<progress class="m8-progress">` avec `value` et `max`.
- Durée inconnue : `m8-dots` (5 `<i>`) ou `m8-ring` (5 `<i>`, 6 pour `m8-large`).
- `m8-medium` ou `m8-large` pour la taille ; `role="progressbar"` et un `aria-label`.

```html
<progress class="m8-progress m8-medium" value="65" max="100"></progress>
<div class="m8-dots m8-medium" role="progressbar" aria-label="Chargement"><i></i><i></i><i></i><i></i><i></i></div>
<div class="m8-ring m8-medium" role="progressbar" aria-label="Chargement"><i></i><i></i><i></i><i></i><i></i></div>
```

## Règles

- Rien sous 2 secondes d'attente.
- Points quand on peut continuer à travailler, anneau quand il faut attendre.
- Au-delà de 10 secondes, proposer d'annuler.
- `m8-paused` estompe une barre en pause.
