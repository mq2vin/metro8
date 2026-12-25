# MessageDialog

**Français** · [English](README.en.md)

Interrompt la personne pour une décision ou une erreur bloquante.

## À fournir

- Un `<dialog class="m8-dialog m8" data-theme="light">`, ouvert par `showModal()`.
- Un titre, une phrase, un ou deux boutons.

```html
<dialog class="m8-dialog m8" data-theme="light">
  <h2>Aucune connexion</h2>
  <p>Vérifiez votre réseau, puis réessayez.</p>
  <form method="dialog" class="m8-dialog-buttons">
    <button class="m8-button m8-button-accent">Réessayer</button>
    <button class="m8-button">Fermer</button>
  </form>
</dialog>
```

## Règles

- Bandeau blanc sur toute la largeur, contenu sur la moitié centrale.
- Le titre dit ce qui se passe, la phrase dit quoi faire.
- Pour une simple confirmation, préférer `Flyout`.
- Mise en page reconstituée : Microsoft n'en publie pas les mesures.
