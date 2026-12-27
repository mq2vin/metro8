# Panorama

[English](README.md) · **Français**

Le Hub, façon Windows Phone : une toile plus large que l'écran, avec un titre géant qui glisse lentement et un arrêt net sur chaque section.

## À fournir

- `m8-panorama` sur la page, un titre `m8-panorama-title` et un bloc `m8-panorama-sections`.
- Une `m8-panorama-section` par thème, avec son titre `m8-panorama-header`.
- Au besoin : une image de fond `m8-panorama-image`, une flèche de retour `m8-back`, et les boutons `m8-panorama-prev` et `m8-panorama-next`.
- Le script `metro8-panorama.js`, dans le `<head>`.

```html
<script src="metro8/metro8-panorama.js"></script>

<main class="m8-panorama">
  <img class="m8-panorama-image" src="fond.jpg" alt="">
  <h1 class="m8-panorama-title">vidéothèque</h1>
  <div class="m8-panorama-sections">
    <section class="m8-panorama-section">
      <h2 class="m8-panorama-header">reprendre</h2>
      …
    </section>
    <section class="m8-panorama-section">
      <h2 class="m8-panorama-header">récents</h2>
      …
    </section>
  </div>
  <button class="m8-panorama-prev" aria-label="Section précédente"></button>
  <button class="m8-panorama-next" aria-label="Section suivante"></button>
</main>
```

## Ce que fait le script

- La page suit la souris ou le doigt, puis s'arrête sur la section la plus proche. Un cran de molette, un geste du pavé tactile ou une flèche du clavier avance d'une section.
- Après la dernière section, la première revient. Avec deux sections, il n'y a pas de boucle.
- Une flèche qui ne mène nulle part disparaît : les deux, si toutes les sections tiennent à l'écran.
- Une section plus haute que l'écran défile d'abord de haut en bas.
- Dans une page qui défile déjà de haut en bas, la molette reste à la page.
- En revenant sur la page, on retrouve la section où l'on était.
- `metro8.panorama.go(element, 2)` va à une section, comptée à partir de 0. L'élément émet `m8-section` à chaque arrivée, avec `event.detail.index`.
- Si la personne a réduit les animations, tout change directement et le titre ne bouge pas.

## Règles

Elles viennent du guide de Microsoft pour Windows Phone.

- Cinq sections au plus, et moins si leur contenu est dense.
- Titre court, en minuscules, lisible sans l'image. Il ne change ni de taille ni de texte.
- Image de fond sombre, douce et peu contrastée. La lib l'adoucit déjà ; `--m8-panorama-opacity` règle ce voile.
- Pas de Pivot, de carte ni de curseur dans une section : leurs gestes se gênent.
- Pour une grande liste à parcourir vite, prendre plutôt Hub.

## Réglages

| Variable | Rôle | Valeur |
|---|---|---|
| `--m8-panorama-step` | D'une section à la suivante | 480 px au moins, 44 % de la largeur ou 80 % de la hauteur ; 90 % de la largeur sur un téléphone |
| `--m8-panorama-left` | Marge gauche | 60 px |
| `--m8-panorama-gap` | Vide entre deux sections | 60 px |
| `--m8-panorama-opacity` | Force de l'image de fond | 0,32 |

Pour rapprocher les sections, mettez dans `--m8-panorama-step` la largeur de leur contenu plus le vide voulu, et ce vide dans `--m8-panorama-gap`. Pour des tuiles de 310 px et 30 px de vide :

```html
<main class="m8-panorama" style="--m8-panorama-step: 340px; --m8-panorama-gap: 30px">
```

Sans ce réglage, à partir de trois sections, le script les élargit au besoin pour que la boucle marche dans une grande fenêtre. Avec lui, votre largeur est gardée ; si les sections ne remplissent plus la fenêtre, on va d'un bout à l'autre, sans boucle.

L'ordre des vitesses (sections, puis image, puis titre) et la boucle sont ceux de Microsoft. Les valeurs exactes des vitesses, la durée de 550 ms et les tailles en grande fenêtre sont reconstituées. Sur un téléphone, les titres de section et les marges gardent les proportions d'origine.
