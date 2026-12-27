# metro8

[English](README.md) · **Français**

Le design Metro de Windows 8 / 8.1 en CSS pur, sans dépendance ni JavaScript obligatoire. Les mesures, les graisses et les animations viennent du code et de la documentation de Microsoft.

**[Voir la démo](https://mq2vin.github.io/metro8/?lang=fr)** · **[Lire la documentation](https://mq2vin.github.io/metro8/docs/fr.html)**

![Écran d'accueil fait avec metro8 : des tuiles colorées sur fond violet foncé](docs/accueil.png)

![Boutons et champs en thème sombre et en thème clair](docs/composants.png)

## Contenu du dépôt

| Fichier ou dossier | Rôle |
|---|---|
| `metro8.css`, `metro8.min.css` | La bibliothèque, lisible ou minifiée |
| `metro8-scroll.js` | Script facultatif : la barre de défilement de Windows 8 |
| `metro8-launch.js` | Script facultatif : ouvrir une page depuis sa tuile, avec l'animation de Windows 8 |
| `metro8-continuum.js` | Script facultatif : passer d'un titre de liste à sa page, comme sur Windows Phone |
| `metro8-panorama.js` | Script facultatif : une page d'entrée à sections qui glissent, comme sur Windows Phone |
| `metro8-react.js`, `metro8-react.d.ts` | Facultatif : les deux transitions précédentes avec React Router |
| `fonts/` | Selawik (police de secours) et la police de 196 icônes |
| `index.html` | La démo, en français et en anglais : tous les composants, les animations et les icônes |
| [`design-system/`](design-system/README.fr.md) | Les couleurs et tailles en variables, 30 composants avec leurs règles d'emploi |
| `docs/` | Le site de documentation, en français et en anglais, et les captures |
| `licenses/` | Les licences des éléments repris |

## Installation

Avec npm, dans un projet Vite par exemple :

```bash
npm install @mq2vin/metro8
```

```js
import '@mq2vin/metro8/metro8.min.css';
import '@mq2vin/metro8/metro8-scroll.js'; // les scripts facultatifs s'importent de la même façon
```

Sans npm, téléchargez le dépôt (bouton **Code**, puis **Download ZIP**). Copiez `metro8.min.css` et le dossier `fonts/` côte à côte dans votre projet, par exemple dans `metro8/`, puis ajoutez :

```html
<link rel="stylesheet" href="metro8/metro8.min.css">
```

Dans les deux cas, mettez la classe `m8` sur la page :

```html
<body class="m8">                    <!-- thème sombre -->
<body class="m8 m8-light">           <!-- thème clair -->
<body class="m8 m8-accent-cobalt">   <!-- autre couleur d'accent -->
```

Avec React, écrivez `className="m8-button"`. Le [guide React](docs/React.fr.md) montre comment suivre l'état des composants et animer les pages avec React Router.

Pour voir tous les composants, ouvrez `index.html` dans un navigateur, ou la [démo en ligne](https://mq2vin.github.io/metro8/?lang=fr).

### Barre de défilement (facultatif)

Dans Windows 8, la barre de défilement est invisible, apparaît par-dessus le contenu quand la souris bouge, puis s'efface au bout de 3 secondes. Pour l'avoir, copiez aussi `metro8-scroll.js` et ajoutez :

```html
<script src="metro8/metro8-scroll.js" defer></script>
```

Le script s'occupe de la page si `m8` est sur `<body>`, des zones de la bibliothèque qui défilent, et de tout élément qui porte la classe `m8-scroll`. Sans lui, la barre du navigateur prend les tailles et les couleurs de Windows 8, et ne se montre que si la souris est dans la zone. Ajoutez `m8-no-scrollbar` pour masquer complètement une barre.

### Ouvrir une page depuis sa tuile (facultatif)

Dans Windows 8, la tuile sur laquelle on clique se retourne, grandit jusqu'à remplir l'écran et montre le logo de l'application, puis la page arrive. Pour l'avoir, copiez `metro8-launch.js` et chargez-le dans `<head>`, après la feuille de style et sans `defer` :

```html
<script src="metro8/metro8-launch.js"></script>

<button class="m8-tile m8-teal" data-m8-launch="courrier">…</button>
<section class="m8-app" id="courrier" hidden>…</section>
```

Une tuile peut aussi être un lien vers une autre page HTML. Le [guide AppLaunch](design-system/components/AppLaunch/README.fr.md) montre les deux.

### Passer d'un titre à sa page (facultatif)

Dans Windows Phone, le titre que l'on touche reste en place pendant que tout le reste pivote, puis devient le titre de la page suivante. Pour l'avoir, copiez `metro8-continuum.js` et chargez-le de la même façon :

```html
<script src="metro8/metro8-continuum.js"></script>

<button class="m8-entry" data-m8-continuum="article">…</button>
<section class="m8-app" id="article" hidden>…</section>
```

Le [guide Continuum](design-system/components/Continuum/README.fr.md) donne les détails.

### Des sections qui glissent (facultatif)

Le Panorama de Windows Phone est une toile plus large que l'écran : on passe d'une section à l'autre, et le titre géant glisse moins vite que le contenu. Pour l'avoir, copiez `metro8-panorama.js` et chargez-le de la même façon :

```html
<script src="metro8/metro8-panorama.js"></script>

<main class="m8-panorama">
  <h1 class="m8-panorama-title">vidéothèque</h1>
  <div class="m8-panorama-sections">
    <section class="m8-panorama-section">…</section>
  </div>
</main>
```

Le [guide Panorama](design-system/components/Panorama/README.fr.md) donne les détails.

## Exemples

```html
<div class="m8-tiles">
  <button class="m8-tile m8-tile-wide m8-teal">
    <span class="m8-icon m8-icon-mail"></span>
    <span class="m8-tile-name">Courrier</span>
    <span class="m8-tile-badge">12</span>
  </button>
  <button class="m8-tile m8-orange">
    <div class="m8-tile-content">
      <p class="m8-tile-head">Titre</p>
      <p>Ligne 1</p>
      <p>Ligne 2</p>
    </div>
  </button>
</div>

<button class="m8-button m8-button-accent">Enregistrer</button>

<label class="m8-toggle">
  <span class="m8-toggle-header">Wi-Fi</span>
  <input type="checkbox" role="switch">
  <span class="m8-toggle-value" data-on="Activé" data-off="Désactivé"></span>
</label>
```

## Bibliothèque ou design system ?

Les composants et les classes sont les mêmes. Chargez l'un ou l'autre, pas les deux.

- **`metro8.css`** suffit pour la plupart des projets : un seul fichier. Le thème clair s'active avec la classe `m8-light`, ou `data-theme="light"` sur le même élément que `m8`.
- **`design-system/`** sépare les variables (`tokens.css`, `tokens.json`) des composants (`components/bundle.css`). Le thème se choisit avec `data-theme="dark"` ou `data-theme="light"`. Il convient pour brancher les valeurs sur d'autres outils, ou pour lire les règles d'emploi.

## Mesures et origine

| Élément | Valeur | Source |
|---|---|---|
| Grille | unité 20 px, sous-unité 5 px | Doc |
| Titre de page | ligne de base à 100 px, marge gauche 120 px | Doc |
| Contenu | à 140 px du haut, 80 px entre groupes | Doc |
| Très grand titre | 42 pt Light, interligne 1,1429 | WinJS |
| Sous-titre | 20 pt Light, interligne 1,2 | WinJS |
| Important / texte / défaut | 11 pt Semibold / Regular / Semilight, interligne 1,3636 | WinJS |
| Légende | 9 pt Regular, interligne 1,6667 | WinJS |
| Espacement des lettres | 0,02 em | WinJS |
| Tuiles | 70 × 70, 150 × 150, 310 × 150, 310 × 310 px | Doc |
| Écart entre tuiles | 10 px | Doc, mesure |
| Texte de tuile | 11 pt Semilight, titre 20 pt Light, marge gauche 20 px | Mesure |
| Lignes de base dans une tuile | 40, 60, 80, 100 px | Mesure |
| Grand chiffre de tuile | 62 pt Light | Mesure |
| Nom de tuile | 11 pt Regular, à 20 px du bord | Mesure |
| Bouton | 90 × 32 px minimum, bordure 2 px | WinJS |
| Champ | 280 × 32 px | WinJS |
| Case / radio | 21 px / 23 px | WinJS |
| Interrupteur | piste 50 × 19 px, curseur 12 × 19 px | WinJS |
| Curseur | piste et poignée de 11 px | WinJS |
| Bouton retour | 41 px | WinJS |
| Commande de barre | 100 × 80 px, anneau 40 px | WinJS |
| Flyout | 70 à 510 px de large, marges 25/20/20/20 | WinJS |
| Entrée de menu | 40 px | WinJS |
| Panneau de paramètres | 346 px, large 646 px | WinJS, doc |
| Animations | courbes, durées, décalages et distances d'origine | WinJS |
| Points de chargement | cycle 3,917 s (barre), 4,305 s (anneau), images clés d'origine | Doc, WinUI |
| Barre de défilement | 17 px, boutons de 33 px, poignée de 48 px au moins, masquée après 3 s | Doc |
| 20 accents | tableau officiel Windows Phone 8 | Doc |

- **WinJS** : la feuille de style de Microsoft, version 3.0.1, [winjs/winjs](https://github.com/winjs/winjs)
- **WinUI** : le code de Microsoft, branche `winui2/main`, [microsoft/microsoft-ui-xaml](https://github.com/microsoft/microsoft-ui-xaml)
- **Doc** : Microsoft Learn
  - [ProgressBar styles and templates](https://learn.microsoft.com/en-us/previous-versions/windows/apps/jj709923(v=win.10))
  - [Laying out an app page](https://learn.microsoft.com/en-us/previous-versions/windows/apps/hh872191(v=win.10))
  - [The tile template catalog](https://learn.microsoft.com/en-us/previous-versions/windows/apps/hh761491(v=win.10))
  - [Tile and tile notification overview](https://learn.microsoft.com/en-us/previous-versions/windows/apps/hh779724(v=win.10))
  - [ScrollBar styles and templates](https://learn.microsoft.com/en-us/previous-versions/windows/apps/jj710190(v=win.10))
  - [ScrollViewer styles and templates](https://learn.microsoft.com/en-us/previous-versions/windows/apps/jj709927(v=win.10))
  - [Using animations in your app](https://learn.microsoft.com/en-us/previous-versions/windows/apps/dn127042(v=win.10))
  - [Themes for Windows Phone](https://learn.microsoft.com/en-us/previous-versions/windows/apps/ff402557(v=vs.105))
- **Mesure** : relevé au pixel sur les images de ces pages

L'origine de chaque valeur est aussi notée dans les commentaires de `metro8.css`.

## Animations

Les menus, les flyouts, le panneau et la barre d'application s'animent seuls, à l'ouverture et à la fermeture, avec l'attribut HTML `popover`. Un flyout qui s'ouvre sous son bouton prend la classe `m8-below` ; sur les côtés, `m8-left` ou `m8-right`.

| Classe | Effet | Durée | Fonction WinJS |
|---|---|---|---|
| `m8-anim-fade-in` / `-out` | fondu | 250 / 167 ms | fadeIn / fadeOut |
| `m8-anim-cross-in` | fondu enchaîné, entrée | 167 ms | crossFade |
| `m8-anim-enter-page` | entrée de page, 100 px, décalage 83 ms par élément | 1000 ms | enterPage |
| `m8-anim-enter-content` | entrée de contenu, 40 px | 550 ms | enterContent |
| `m8-anim-exit` | sortie de page ou de contenu | 117 ms | exitPage / exitContent |
| `m8-anim-popup` / `-out` | popup, 50 px | 367 / 83 ms | showPopup / hidePopup |
| `m8-anim-panel` / `-out` | panneau latéral | 550 ms | showPanel / hidePanel |
| `m8-anim-edge` / `-out` | barre en bord d'écran | 367 ms | showEdgeUI / hideEdgeUI |
| `m8-anim-add` / `-remove` | ajout, suppression dans une liste | 120 ms | createAddToListAnimation, createDeleteFromListAnimation |
| `m8-anim-badge` | badge, 24 px | 1333 ms | updateBadge |
| `m8-anim-turnstile`, `-out`, `-back`, `-back-out` | tourniquet, décalage 50 ms par élément | 300 / 128 ms | turnstile… |
| `m8-anim-slide-up` / `-down` | glissement vertical, 200 px | 350 / 250 ms | slideUp / slideDown |
| `m8-anim-slide-left-in`, `-left-out`, `-right-in`, `-right-out` | onglets du pivot | 350 ms | slideLeftIn… |
| `m8-anim-continuum`, `-root`, `-item`, `-out`, `-item-out`, `-back`, `-back-item`, `-back-out` | continuum | 120 à 350 ms | continuum… |

Pour décaler une série d'éléments, donnez à chacun son rang : `style="--m8-i: 2"`.

## Limites

**À écrire en JavaScript de votre côté**
- la position d'un menu près de son bouton, le changement d'onglet du pivot, la sélection dans une liste ;
- les animations qui demandent de mesurer les éléments : réorganisation d'une liste, dépliage, balayage, défilement des en-têtes du pivot, glisser-déposer dans une grille.

**Reconstitué, car Microsoft ne publie pas la valeur** (marqué `[Recons.]` dans le CSS)
- le dessin intérieur des cases et des boutons radio ;
- la position du repère tactile de 4 px, placé contre le bord ;
- la mise en page de la boîte de message ;
- le retournement de la tuile qui ouvre une page, et le retour à l'accueil ;
- le vol du titre dans la transition continuum, sur une idée du thème [Continuum](https://continuum-theme.netlify.app/) ;
- la taille des icônes dans les tuiles et la durée d'affichage de chaque face d'une tuile animée.

**Repris d'autres sources**
- la dérive lente des points de chargement, d'après [MahApps.Metro](https://github.com/MahApps/MahApps.Metro) ;
- les huit dégradés de tuiles, relevés par des tiers, puis comparés à une capture officielle : sept correspondent à 2 niveaux RVB près, le violet foncé n'a pu être vérifié que du côté sombre.

**Contraste.** Certaines couleurs d'origine sont trop claires pour un petit texte blanc : le côté clair des tuiles sarcelle, bleue, orange et verte, et des accents comme citron, ambre ou jaune. Elles sont gardées telles quelles.

**Police.** Segoe UI appartient à Microsoft et ne peut pas être redistribuée. Elle est utilisée si elle est installée (Windows). Ailleurs, Selawik prend le relais : une police libre de Microsoft, aux mêmes largeurs, avec un dessin un peu différent.

**Navigateurs.** Chrome et Edge 121+, Safari 17.5+, Firefox 125+. Seul Chromium a été testé. Le fondu de fermeture des menus demande Chrome 117+, Safari 18+ ou Firefox 129+ ; sans lui, ils se ferment d'un coup. Dans Safari, le texte en Selawik peut se décaler d'environ 1 px. Dans Firefox, sans `metro8-scroll.js`, seules les couleurs de la barre de défilement changent.

## Modifier la bibliothèque

Modifiez `metro8.css`, puis régénérez la version minifiée :

```sh
npx esbuild metro8.css --minify --outfile=metro8.min.css --allow-overwrite
```

Le site de documentation est construit à partir du README et des guides de `design-system/`. Après avoir modifié l'un d'eux, reconstruisez-le (Node 18 ou plus récent) :

```sh
node docs/build.mjs
```

## Licences

Le code de ce projet est sous [licence MIT](LICENSE), sauf ces éléments, qui gardent la leur :

| Élément | Titulaire | Licence |
|---|---|---|
| Mesures, couleurs, animations et icônes adaptées de WinJS 3.0.1 | Microsoft Open Technologies, Inc. | [Apache 2.0](licenses/WinJS-Apache-2.0.txt) |
| Images clés des points de chargement, adaptées de WinUI | Microsoft Corporation | [MIT](licenses/WinUI-MIT.txt) |
| Police Selawik | Microsoft Corporation | [SIL OFL 1.1](fonts/LICENSE-Selawik-OFL.txt) |

Changements par rapport à WinJS : réécriture en CSS autonome, classes renommées, police d'icônes convertie en WOFF2.

Projet indépendant et non officiel, sans lien avec Microsoft. Windows, Segoe et Selawik sont des marques de Microsoft.
