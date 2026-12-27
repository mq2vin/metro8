# StartScreen

[English](README.md) · **Français**

Écran d'accueil : un titre et des groupes de tuiles qui défilent horizontalement.

## À fournir

- Un titre court dans `m8-start-title`.
- Un `m8-groups` avec un `m8-tiles` par groupe.

```html
<main class="m8-start">
  <h1 class="m8-start-title">Accueil</h1>
  <div class="m8-groups">
    <div class="m8-tiles">…</div>
    <div class="m8-tiles">…</div>
  </div>
</main>
```

## Règles

- Écran de lancement seulement. Pour l'entrée de votre application, prendre Hub.
- Fond `m8-start-bg` dans les deux thèmes, texte en `m8-on-accent`.
- Trois rangées de tuiles moyennes pour un écran de 768 px de haut.
- `m8-group-gap` entre deux groupes ; ne pas tracer de séparateur.
