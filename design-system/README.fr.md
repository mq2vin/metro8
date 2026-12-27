# Metro 8, le design system

[English](README.md) · **Français**

Des tuiles, une grille de 20 px, et du texte pour tout le reste.

Metro 8 reprend le langage visuel de Windows 8 : aplats de couleur, angles droits, grand texte fin, mouvement rapide. Il sert à des applications et des sites plein écran, en thème sombre ou clair.

## Voix et contenu

- **Des mots courts, dits simplement.** Un nom pour une tuile (« Courrier », « Météo »), un verbe pour une action (« Enregistrer », « Tout effacer »).
- **Majuscule au premier mot seulement** : « Tout effacer », jamais « Tout Effacer ». Jamais de texte tout en capitales.
- **Les titres du pivot sont en minuscules** : « récents », « tous », « favoris ».
- **Montrer l'information, pas le chemin pour y aller.** Une tuile affiche « Compte rendu de lundi », pas « 1 nouveau message ».
- **Un message dit ce qui se passe, puis quoi faire** : « Aucune connexion », « Vérifiez votre réseau, puis réessayez. »
- Pas d'emoji, pas de point d'exclamation.

## Fondations visuelles

### Principe
Le contenu remplace la décoration. On organise une page par l'alignement, la taille du texte et le vide : pas de cadre, pas de trait, pas d'ombre, pas d'arrondi, pas de dégradé en dehors des tuiles.

### Couleur
- Deux thèmes, `dark` (par défaut) et `light`, posés par `data-theme` sur la page ou sur une partie de la page.
- Le texte est toujours en `m8-fg` sur `m8-bg`. La hiérarchie vient de la taille et de la graisse, pas de gris intermédiaires.
- **Un seul accent par application**, `m8-accent` : bouton principal, sélection, interrupteurs, progression. Le violet d'origine se remplace par une classe `m8-accent-…` sur la racine (20 couleurs). Au-dessus, le texte est en `m8-on-accent`.
- **Les couleurs de tuile sont réservées à l'écran d'accueil.** Chacune va du foncé (`m8-teal-from`) au clair (`m8-teal-to`), de gauche à droite. Fond de l'écran : `m8-start-bg`.
- Un élément enfoncé s'inverse : fond `m8-fg`, texte `m8-fg-inverse`.
- **Contrastes à surveiller.** Plusieurs couleurs d'origine sont trop claires pour un petit texte blanc : le côté clair des tuiles sarcelle, bleue, orange et verte, et des accents comme `m8-accent-lime`, `m8-accent-amber` ou `m8-accent-yellow`. Leur note donne le rapport exact.

### Typographie
- Segoe UI, en cinq graisses : Light (200), Semilight (300), Regular (400), Semibold (600), Bold (700). Sur un appareil qui ne l'a pas, Selawik prend le relais avec les mêmes largeurs.
- **Peu de tailles, très écartées** : `m8-type-xx-large` (titre de page), `m8-type-x-large` (titre de groupe), puis une seule taille de texte en trois graisses, `m8-type-large`, `m8-type-medium` et `m8-type-small`. `m8-type-xx-small` pour les légendes.
- Le texte par défaut est `m8-type-small`, en Semilight. Plus c'est grand, plus c'est fin.
- Toujours aligné à gauche. Jamais centré, sauf dans un bouton.

### Grille et espacement
- Unité `m8-unit` (20 px), divisée en `m8-subunit` (5 px).
- Titre et contenu partent de `m8-margin-left` (120 px). Ligne de base du titre à 100 px, contenu à `m8-content-top` (140 px).
- `m8-tile-gap` (10 px) entre images ou tuiles, `m8-unit` entre lignes de liste, `m8-list-gap` (40 px) entre colonnes, `m8-group-gap` (80 px) entre groupes.
- Une page riche défile **horizontalement**. Sur téléphone, elle défile verticalement et `m8-margin-left` passe à 20 px.
- Une page défile dans un seul sens. La barre est invisible au repos : voir `ScrollBar`.

### Forme
- `m8-radius` vaut 0. Les seuls ronds sont de vrais cercles (`m8-radius-round`) : bouton retour, commandes de barre, radios.
- Bordures de 2 px sur les contrôles et les surfaces flottantes. Aucune ombre.

### États
- Survol : voile léger, ou contour de 3 px (`m8-item-hover`) sur une tuile ou un élément de liste.
- Enfoncé : inversion des couleurs, ou retrait de 2,5 % (7 px au plus) sur une tuile.
- Focus clavier : contour pointillé de 1 px en `m8-fg`, plein de 2 px sur une tuile.
- Désactivé : `m8-fg-disabled`.

### Mouvement
Tout entre vite et se pose doucement : courbe `m8-ease`, déplacement court, léger fondu. Ce qui sort disparaît plus vite que ce qui entre. Voir [Mouvement](Mouvement.md).

## Iconographie

- Une police de 196 icônes pleines, monochromes : classe `m8-icon`, puis `m8-icon-mail`, `m8-icon-settings`… La liste est dans le composant Icon.
- L'icône prend la couleur du texte. Dans une commande de barre, elle est cerclée ; sur une tuile, elle est grande (64 px) et blanche.
- Toujours un mot avec l'icône, visible ou en `aria-label`.
- Pas de logo dans ce système : écrire le nom de l'application en texte, en `m8-type-xx-large`.

## Composants

Chaque dossier contient un guide (`README.fr.md`) et un aperçu à ouvrir dans un navigateur (`preview.html`).

| Famille | Composant | Rôle |
|---|---|---|
| Fondations | [Icon](components/Icon/README.fr.md) | Police de 196 icônes monochromes. |
| Fondations | [Motion](components/Motion/README.fr.md) | Classes d'animation, à rejouer ici. |
| Tuiles | [AppLaunch](components/AppLaunch/README.fr.md) | Ouvre une page depuis sa tuile : la tuile se retourne, grandit et montre son logo, puis la page entre. |
| Tuiles | [LiveTile](components/LiveTile/README.fr.md) | Contenu d'une tuile : textes, grand chiffre, image ou deux faces qui défilent. |
| Tuiles | [StartScreen](components/StartScreen/README.fr.md) | Écran d'accueil : un titre et des groupes de tuiles qui défilent horizontalement. |
| Tuiles | [Tile](components/Tile/README.fr.md) | Raccourci coloré de l'écran d'accueil, en quatre tailles. |
| Actions | [AppBar](components/AppBar/README.fr.md) | Barre de commandes rondes en bas de l'écran, pour les actions sur le contenu. |
| Actions | [BackButton](components/BackButton/README.fr.md) | Cercle de 41 px qui ramène à la page précédente. |
| Actions | [Button](components/Button/README.fr.md) | Déclenche une action dans la page. |
| Actions | [Menu](components/Menu/README.fr.md) | Liste d'actions liée à un bouton. |
| Saisie | [CheckRadio](components/CheckRadio/README.fr.md) | Case à cocher et bouton radio, avec leur texte. |
| Saisie | [SearchBox](components/SearchBox/README.fr.md) | Champ de recherche avec bouton et suggestions. |
| Saisie | [Slider](components/Slider/README.fr.md) | Choisit une valeur approximative sur une plage. |
| Saisie | [TextField](components/TextField/README.fr.md) | Champ de texte, zone de texte et liste déroulante. |
| Saisie | [ToggleSwitch](components/ToggleSwitch/README.fr.md) | Active ou désactive un réglage, avec effet immédiat. |
| Navigation | [Continuum](components/Continuum/README.fr.md) | Passe d'un titre de liste à sa page : tout pivote et s'efface, le titre s'envole et devient celui de la page. |
| Navigation | [FlipView](components/FlipView/README.fr.md) | Fait défiler des images une à une, avec deux flèches. |
| Navigation | [Hub](components/Hub/README.fr.md) | Page d'entrée d'une application : un grand titre, puis des sections côte à côte, chacune avec son titre. |
| Navigation | [Panorama](components/Panorama/README.fr.md) | Le Hub façon Windows Phone : un titre géant qui glisse lentement et un arrêt net sur chaque section. |
| Navigation | [NavBar](components/NavBar/README.fr.md) | Commandes de navigation de 210 × 50 px, en haut de l'écran. |
| Navigation | [PageLayout](components/PageLayout/README.fr.md) | Page type : bouton retour, grand titre et contenu calés sur la grille. |
| Navigation | [Pivot](components/Pivot/README.fr.md) | Onglets en très grand texte pour passer d'une vue à l'autre. |
| Navigation | [ScrollBar](components/ScrollBar/README.fr.md) | Barre de défilement de Windows 8, invisible au repos. |
| Navigation | [SelectionList](components/SelectionList/README.fr.md) | Grille d'éléments que l'on peut sélectionner. |
| Surfaces | [Flyout](components/Flyout/README.fr.md) | Petite surface temporaire : une confirmation, un réglage, une précision. |
| Surfaces | [MessageDialog](components/MessageDialog/README.fr.md) | Interrompt la personne pour une décision ou une erreur bloquante. |
| Surfaces | [SettingsPane](components/SettingsPane/README.fr.md) | Panneau de réglages qui glisse depuis le bord droit. |
| Surfaces | [Tooltip](components/Tooltip/README.fr.md) | Précise le rôle d'un élément au survol ou au focus. |
| État | [Progress](components/Progress/README.fr.md) | Barre, points et anneau pour montrer une attente. |
| État | [Rating](components/Rating/README.fr.md) | Note sur cinq étoiles. |

Mesures exactes : [Mesures.md](Mesures.md). Animations : [Mouvement.md](Mouvement.md).

## Mise en œuvre

1. Charger `tokens.css` (les variables de `tokens.json`), puis `components/bundle.css`. Sans les variables, les composants n'ont ni couleur ni police.
2. Mettre `class="m8"` sur la racine et `data-theme="dark"` ou `"light"` sur la page. Pour changer de thème dans une partie de la page : `class="m8" data-theme="light"`.
3. Écrire le HTML des composants tel que leur guide le donne. Tout est en CSS : aucun composant React. Trois scripts facultatifs : [`metro8-scroll.js`](../metro8-scroll.js) pour la barre de défilement, [`metro8-launch.js`](../metro8-launch.js) pour ouvrir une page depuis sa tuile, [`metro8-continuum.js`](../metro8-continuum.js) pour passer d'un titre à sa page. Dans un projet React, suivre le [guide React](../docs/React.fr.md).
4. Menus, flyouts, panneau et barre s'ouvrent avec l'attribut HTML `popover` et s'animent seuls.
5. Restent à écrire en script : la position d'un menu près de son bouton, le changement d'onglet du pivot, la sélection dans une liste, le défilement des images.

Le violet de Windows 8, les tuiles et Segoe UI évoquent fortement Microsoft : ne pas ajouter le logo Windows ni présenter une application comme un produit Microsoft.

Licences : mesures et icônes adaptées de WinJS (Apache 2.0), points de chargement de WinUI (MIT), Selawik (SIL OFL 1.1). Les textes sont dans [`licenses/`](../licenses) et [`fonts/`](fonts/LICENSE-Selawik-OFL.txt).
