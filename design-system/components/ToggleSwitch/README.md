# ToggleSwitch

**Français** · [English](README.en.md)

Active ou désactive un réglage, avec effet immédiat.

## À fournir

- Un titre `m8-toggle-header`.
- L'`<input type="checkbox" role="switch">`, placé avant la valeur.
- Les deux textes d'état dans `data-on` et `data-off`.

```html
<label class="m8-toggle">
  <span class="m8-toggle-header">Wi-Fi</span>
  <input type="checkbox" role="switch" checked>
  <span class="m8-toggle-value" data-on="Activé" data-off="Désactivé"></span>
</label>
```

## Règles

- Toujours écrire l'état en toutes lettres : la couleur seule ne suffit pas.
- Nommer le réglage, pas l'action : « Wi-Fi », pas « Activer le Wi-Fi ».
