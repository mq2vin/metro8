# SettingsPane

**Français** · [English](README.en.md)

Panneau de réglages qui glisse depuis le bord droit.

## À fournir

- Un `m8-settings` avec `popover` et `data-theme="light"`.
- Un en-tête `m8-settings-header` : retour et titre. Puis `m8-settings-content` et ses `m8-settings-section`.

```html
<div class="m8-settings m8" id="reglages" popover data-theme="light">
  <div class="m8-settings-header">
    <button class="m8-back m8-back-small" popovertarget="reglages" aria-label="Fermer"></button>
    <h2>Paramètres</h2>
  </div>
  <div class="m8-settings-content">…</div>
</div>
```

## Règles

- Toujours clair, même dans une application sombre ; en-tête en `m8-accent`.
- Les réglages s'appliquent tout de suite : aucun bouton Enregistrer.
- `m8-wide` (646 px) seulement si le contenu l'exige.
