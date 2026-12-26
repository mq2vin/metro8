# Mouvement

[English](Motion.md) · **Français**

Le mouvement explique d'où vient un élément et où il va. Courbe commune : `m8-ease`. Pour décaler une série, donner à chaque élément son rang : `style="--m8-i: 2"`.

## Au quotidien

| Classe | Quand | Durée |
|---|---|---|
| `m8-anim-enter-page` | une page s'ouvre : titre, puis groupes, 83 ms d'écart, 100 px | 1000 ms |
| `m8-anim-enter-content` | un contenu en remplace un autre, 40 px | 550 ms |
| `m8-anim-exit` | une page ou un contenu part | 117 ms |
| `m8-anim-fade-in`, `m8-anim-fade-out` | un élément apparaît ou disparaît sur place | 250, 167 ms |
| `m8-anim-cross-in` | fondu enchaîné, entrée | 167 ms |
| `m8-anim-add`, `m8-anim-remove` | ajout ou suppression dans une liste | 120 ms |
| `m8-anim-badge` | un badge change | 1333 ms |
| `m8-dragging` | l'élément est déplacé à la main | 240 ms |

## Surfaces

Menus, flyouts, panneau et barre d'application s'animent seuls avec `popover`. Les classes servent aux autres cas.

| Classe | Quand | Durée |
|---|---|---|
| `m8-anim-popup`, `m8-anim-popup-out` | petite surface, 50 px depuis son bouton | 367, 83 ms |
| `m8-anim-panel`, `m8-anim-panel-out` | panneau latéral, toute sa largeur | 550 ms |
| `m8-anim-edge`, `m8-anim-edge-out` | barre en bord d'écran, toute sa hauteur | 367 ms |

## Ouverture depuis une tuile

Avec `metro8-launch.js`, voir `AppLaunch`.

| Étape | Mouvement | Durée |
|---|---|---|
| Tuile | elle se retourne et grandit jusqu'à remplir l'écran (reconstitué) | 550 ms |
| Écran de démarrage | il reste affiché, puis se fond dans la page | 250, 167 ms |
| Page | titre, puis groupes, 83 ms d'écart, 100 px | 1000 ms |
| Retour | la page s'efface, les tuiles grandissent (reconstitué) | 167, 367 ms |

## D'un titre à sa page

Avec `metro8-continuum.js`, voir `Continuum`.

| Étape | Mouvement | Durée |
|---|---|---|
| Départ | tout pivote et s'efface sauf le titre choisi, 50 ms d'écart | 128 ms |
| Vol | le titre grandit et rejoint le haut de la page (reconstitué) | 350 ms |
| Arrivée | le reste de la page pivote et se pose, 50 ms d'écart | 300 ms |
| Retour | la même chose en sens inverse | 128, 250, 300 ms |

## Changements de page sur téléphone

| Classe | Quand | Durée |
|---|---|---|
| `m8-anim-turnstile`, `-out`, `-back`, `-back-out` | aller et retour entre deux pages, 50 ms d'écart | 300, 128 ms |
| `m8-anim-slide-up`, `m8-anim-slide-down` | page temporaire | 350, 250 ms |
| `m8-anim-slide-left-in`, `-left-out`, `-right-in`, `-right-out` | onglets du pivot | 350 ms |
| `m8-anim-continuum`, `-root`, `-item`, `-out`, `-item-out`, `-back`, `-back-item`, `-back-out` | un élément choisi devient le titre de la page suivante | 120 à 350 ms |

## Règles

- Un seul mouvement à la fois : une page entre ou une surface s'ouvre, pas les deux.
- Ce qui sort part vite et sans se déplacer, sauf un panneau ou une barre.
- Rien ne bouge en boucle, sauf une tuile animée et un chargement.
- Quand la personne réduit les animations, tout s'affiche sans mouvement : ne jamais y mettre une information indispensable.
