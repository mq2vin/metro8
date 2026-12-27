// Construit docs/index.html (anglais) et docs/fr.html (francais) a partir des README et des guides de design-system/.
// A relancer apres avoir modifie un guide, metro8.css ou examples.mjs :  node docs/build.mjs
import { readFileSync, writeFileSync } from 'node:fs';
import { posix } from 'node:path';
import examples from './examples.mjs';

const root = new URL('../', import.meta.url), read = p => readFileSync(new URL(p, root), 'utf8');
const REPO = 'https://github.com/mq2vin/metro8/', css = read('metro8.css');
const tokens = Object.values(JSON.parse(read('design-system/tokens.json'))).flatMap(f => f?.tokens ?? []);
const token = Object.fromEntries(tokens.map(x => [x.name, typeof x.value === 'object' ? x.value.dark : x.value]));
const esc = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

const FAMILIES = [
  ['Foundations', 'Fondations', ['Icon', 'Motion']],
  ['Tiles', 'Tuiles', ['StartScreen', 'Tile', 'LiveTile', 'AppLaunch']],
  ['Actions', 'Actions', ['Button', 'BackButton', 'AppBar', 'Menu']],
  ['Input', 'Saisie', ['TextField', 'CheckRadio', 'ToggleSwitch', 'Slider', 'SearchBox']],
  ['Navigation', 'Navigation', ['PageLayout', 'Continuum', 'Hub', 'Panorama', 'Pivot', 'NavBar', 'FlipView', 'SelectionList', 'ScrollBar']],
  ['Surfaces', 'Surfaces', ['Flyout', 'MessageDialog', 'SettingsPane', 'Tooltip']],
  ['Status', 'État', ['Progress', 'Rating']],
];
const COMPONENTS = FAMILIES.flatMap(f => f[2]);
// Autres mots pour la recherche : anglais, francais
const ALSO = {
  Icon: ['icons font', 'icônes police'], Motion: ['animations', 'animations'], StartScreen: ['home', "écran d'accueil"], Tile: ['tiles', 'tuile'], LiveTile: ['live tiles', 'tuile animée'], AppLaunch: ['open splash screen transition flip', 'ouvrir ouverture lancement écran de démarrage transition'],
  Button: ['buttons', 'bouton'], BackButton: ['previous', 'bouton retour'], AppBar: ['toolbar command', "barre d'application commande"], Menu: ['dropdown context', 'menu liste'],
  TextField: ['input textarea select date', 'champ de texte liste date'], CheckRadio: ['checkbox radio button', 'case à cocher bouton radio'], ToggleSwitch: ['switch', 'interrupteur'], Slider: ['range', 'curseur'], SearchBox: ['search field', 'recherche'],
  PageLayout: ['page grid', 'page grille'], Continuum: ['transition article title list detail', 'transition article titre liste détail'], Hub: ['landing', 'page d’entrée'], Panorama: ['sections windows phone snap parallax', 'sections windows phone défilement'], Pivot: ['tabs', 'onglets'], NavBar: ['navigation bar', 'barre de navigation'], FlipView: ['carousel images', 'carrousel images'], SelectionList: ['listview grid', 'liste à sélection'], ScrollBar: ['scrollbar overflow', 'barre de défilement'],
  Flyout: ['popover popup', 'popup'], MessageDialog: ['modal alert', 'boîte de message'], SettingsPane: ['panel sidebar', 'panneau paramètres'], Tooltip: ['hint', 'infobulle'],
  Progress: ['loading spinner', 'progression chargement'], Rating: ['stars', 'note étoiles'],
};

function build(fr) {
  const t = (en, f) => fr ? f : en, readme = fr ? 'README.fr.md' : 'README.md', num = x => fr ? x.replace('.', ',') : x;

  // ---- petit lecteur de Markdown, pour ce que les guides utilisent
  const link = (href, from) => {
    if (href.startsWith('https://mq2vin.github.io/metro8/')) return href.replace('https://mq2vin.github.io/metro8/', '../index.html');
    if (/^(https?:|#)/.test(href)) return href;
    const p = posix.normalize(posix.join(posix.dirname(from), href)), c = p.match(/^design-system\/components\/(\w+)\//);
    if (c) return '#' + c[1].toLowerCase();
    if (/^docs\/React/.test(p)) return '#react';
    if (/^design-system\/README/.test(p)) return '#library';
    if (/^design-system\/(Mesures|Measurements)\.md$/.test(p)) return '#measurements';
    if (/^design-system\/(Mouvement|Motion)\.md$/.test(p)) return '#animations';
    return REPO + (/\.\w+$|LICENSE$/.test(p) ? 'blob' : 'tree') + '/main/' + p;
  };
  // Les guides nomment les jetons du design system : ici, on donne la variable de metro8.css, ou sa valeur
  const name = (s, here) => {
    if (COMPONENTS.includes(s) && s !== here) return `<a href="#${s.toLowerCase()}">${s}</a>`;
    if (s === 'm8-radius') s = 'border-radius';
    else if (s === 'm8-radius-round') s = 'border-radius: 50%';
    else if (/^m8-[\w-]+$/.test(s) && !new RegExp(`\\.${s}(?![\\w-])`).test(css)) {
      if (css.includes(`--${s}:`)) s = '--' + s;
      else if (s in token) s = token[s];
      else if (s !== 'm8-section') throw new Error('nom inconnu dans un guide : ' + s); // m8-section : evenement de metro8-panorama.js
    }
    return `<code>${esc(s)}</code>`;
  };
  const inline = (s, from, here) => {
    const kept = [], keep = h => `\0${kept.push(h) - 1}\0`;
    s = s.replace(/\[([^\]]+)\]\(((?:[^()\s]|\([^()]*\))+)\)/g, (_, a, u) => keep(`<a href="${esc(link(u, from))}">${inline(a, from, here)}</a>`))
      .replace(/`([^`]+)`/g, (_, c) => keep(name(c, here)));
    s = esc(s).replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>');
    while (s.includes('\0')) s = s.replace(/\0(\d+)\0/g, (_, i) => kept[i]);
    return s;
  };
  const code = src => `<div class="d-code"><pre class="m8-scroll" tabindex="0"><code>${esc(src).replace(/&lt;!--[\s\S]*?--&gt;/g, '<i>$&</i>')}</code></pre><button type="button">${t('Copy', 'Copier')}</button></div>`;
  const list = (rows, tag, f) => {
    let out = '';
    for (let i = 0; i < rows.length; i++) {
      const sub = [];
      while (/^\s+- /.test(rows[i + 1] ?? '')) sub.push(rows[++i].trim());
      const item = rows[i - sub.length].replace(/^(- |\d+\. )/, '');
      out += `<li>${f(item)}${sub.length ? list(sub, 'ul', f) : ''}</li>`;
    }
    return `<${tag}>${out}</${tag}>`;
  };
  const md = (src, from, here = '') => {
    const f = s => inline(s, from, here), L = src.trim().split('\n');
    let out = '';
    for (let i = 0; i < L.length;) {
      const l = L[i];
      const take = ok => { const r = []; while (i < L.length && ok(L[i])) r.push(L[i++]); return r; };
      if (!l.trim()) i++;
      else if (l.startsWith('```')) { i++; const c = take(x => !x.startsWith('```')); i++; out += code(c.join('\n')); }
      else if (l.startsWith('#')) { out += `<h3>${f(l.replace(/^#+ /, ''))}</h3>`; i++; }
      else if (l.startsWith('|')) {
        const [h, , ...r] = take(x => x.startsWith('|')).map(x => x.slice(1, -1).split('|').map(c => f(c.trim())));
        out += `<div class="d-table m8-scroll" tabindex="0"><table><thead><tr>${h.map(c => `<th scope="col">${c}</th>`).join('')}</tr></thead><tbody>${r.map(x => `<tr>${x.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
      } else if (l.startsWith('- ')) out += list(take(x => /^\s*- /.test(x)), 'ul', f);
      else if (/^\d+\. /.test(l)) out += list(take(x => /^\d+\. /.test(x)), 'ol', f);
      else out += `<p>${f(take(x => x.trim() && !/^(```|#|\||- |\d+\. )/.test(x)).join(' '))}</p>`;
    }
    return out;
  };
  const sections = src => src.split(/^## /m).slice(1).map(s => [s.slice(0, s.indexOf('\n')), s.slice(s.indexOf('\n') + 1).replace(/^### /gm, '## ')]);

  // ---- contenu
  const main = read(readme), R = sections(main), ds = 'design-system/' + readme, D = sections(read(ds));
  const lead = main.split('\n').find(l => /^(The Metro|Le design)/.test(l));
  const lum = h => [1, 3, 5].map(i => parseInt(h.substr(i, 2), 16) / 255).map(c => c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4).reduce((s, c, i) => s + c * [0.2126, 0.7152, 0.0722][i], 0);
  const ratio = h => num((1.05 / (lum(h) + 0.05)).toFixed(1)) + ':1';
  const accents = [...css.matchAll(/\.(m8-accent-\w+) \{ --m8-a: (#\w{6}); \}/g)], tiles = [...css.matchAll(/\.(m8-[\w-]+)\s*\{ --m8-tile-dark: (#\w{6}); --m8-tile-light: (#\w{6}); \}/g)];
  const theme = sel => Object.fromEntries([...css.slice(css.indexOf('\n' + sel + ' {')).split('}')[0].matchAll(/--(m8-[\w-]+): ([^;]+);/g)].map(m => [m[1], m[2]]));
  const dark = theme('.m8, .m8-dark, [data-theme="dark"]'), pale = theme('.m8-light, [data-theme="light"]'), sizes = theme(':root');
  const swatch = (bg, name, ...l) => `<div><span style="background:${bg}"></span><code>${name}</code><br>${l.join('<br>')}</div>`;
  const chip = c => c ? `<code>${c}</code>` : t('same', 'identique');
  const variable = (n, en, f) => `<tr><td><code>--${n}</code></td>${n in sizes ? `<td colspan="2"><code>${sizes[n]}</code></td>` : `<td>${chip(dark[n])}</td><td>${chip(pale[n])}</td>`}<td>${t(en, f)}</td></tr>`;
  const colors = `<p>${t('One accent per app: put its class on <code>&lt;body&gt;</code>. It colors the main button, the selection, switches, progress and links.', "Un seul accent par application : mettez sa classe sur <code>&lt;body&gt;</code>. Il colore le bouton principal, la sélection, les interrupteurs, la progression et les liens.")}</p>`
    + code('<body class="m8 m8-accent-cobalt">')
    + `<p>${t('For your own color, use any name that starts with <code>m8-accent-</code> and set <code>--m8-a</code>:', 'Pour votre propre couleur, prenez un nom qui commence par <code>m8-accent-</code> et donnez <code>--m8-a</code> :')}</p>`
    + code('<body class="m8 m8-accent-perso" style="--m8-a: #0A7D5A">'.replace('perso', t('mine', 'perso')))
    + `<h3>${t('The 20 accents', 'Les 20 accents')}</h3><p>${t('The ratio is the contrast with white text. Below 4.5:1, avoid small white text on that color.', 'Le rapport est le contraste avec un texte blanc. En dessous de 4,5:1, évitez un petit texte blanc sur cette couleur.')}</p><div class="d-swatches">${accents.map(([, c, h]) => swatch(h, c, h + ' · ' + ratio(h))).join('')}</div>`
    + `<h3>${t('Tiles', 'Tuiles')}</h3><p>${t('These gradients are for the start screen. The ratio is measured on the light side, where contrast is lowest.', "Ces dégradés sont réservés à l'écran d'accueil. Le rapport est pris du côté clair, le moins contrasté.")}</p><div class="d-swatches">${tiles.map(([, c, a, z]) => swatch(`linear-gradient(90deg, ${a}, ${z})`, c, a + ' → ' + z, ratio(z))).join('')}</div>`
    + `<h3>${t('Main variables', 'Variables principales')}</h3><div class="d-table m8-scroll" tabindex="0"><table><thead><tr>${[t('Variable', 'Variable'), t('Dark', 'Sombre'), t('Light', 'Clair'), t('Used for', 'Rôle')].map(x => `<th scope="col">${x}</th>`).join('')}</tr></thead><tbody>`
    + [['m8-bg', 'App background', "Fond de l'application"], ['m8-fg', 'Text and icons', 'Texte et icônes'], ['m8-fg-inverse', 'Text of a pressed element', "Texte d'un élément enfoncé"], ['m8-fg-disabled', 'Disabled text', 'Texte désactivé'], ['m8-hover', 'Hover veil', 'Voile de survol'], ['m8-item-hover', 'Hover outline of tiles', 'Contour de survol des tuiles'], ['m8-accent', 'Accent', 'Accent'], ['m8-link', 'Links', 'Liens'],
      ['m8-margin-left', 'Left page margin', 'Marge gauche de la page'], ['m8-content-top', 'Top of the content', 'Haut du contenu'], ['m8-group-gap', 'Gap between groups', 'Écart entre groupes'], ['m8-tile-gap', 'Gap between tiles', 'Écart entre tuiles'], ['m8-ease', 'Curve of the animations', 'Courbe des animations']].map(v => variable(...v)).join('')
    + '</tbody></table></div>';
  const names = [...css.matchAll(/\.m8-icon-([a-z0-9]+)::before/g)].map(m => m[1]);
  const icons = `<label class="m8-label" for="x-icons">${t('Find an icon', 'Trouver une icône')}</label><input class="m8-input" id="x-icons" type="text" autocomplete="off" spellcheck="false" placeholder="mail"><p style="margin:10px 0 0">${t('Click an icon to copy its code.', 'Cliquez sur une icône pour copier son code.')}</p><div class="d-icons">${names.map(n => `<button type="button" data-icon="${n}" title="${n}"><span class="m8-icon m8-icon-${n}" aria-hidden="true"></span>${n}</button>`).join('')}</div>`;
  const component = c => {
    const from = `design-system/components/${c}/${readme}`, src = read(from).split('\n').slice(4).join('\n'), cut = src.search(/^## /m);
    return md(src.slice(0, cut), from, c) + `<h3>${t('Example', 'Exemple')}</h3><div class="d-example">${c === 'Icon' ? icons : examples[c](t)}</div>` + md(src.slice(cut).replace(/^## /gm, '# '), from, c);
  };
  const guide = p => md(read('design-system/' + p).split('\n').slice(4).join('\n'), 'design-system/' + p);
  // Ici, les contrastes sont sur la page Couleurs, pas dans les notes de tokens.json
  const note = t('Their note in `tokens.json` gives the exact ratio.', 'Leur note donne le rapport exact.');
  if (!D[1][1].includes(note)) throw new Error('phrase introuvable : ' + note);
  const principles = D[1][1].replace(note, t('The [Colors](#colors) page gives the exact ratio.', 'La page [Couleurs](#colors) donne le rapport exact.'));
  const part = i => md(R[i][1], readme), nav = [
    [t('Get started', 'Démarrer'), [['installation', R[1][0], '', md(lead, readme) + part(1)], ['examples', R[2][0], '', part(2)], ['react', 'React', 'jsx react router typescript', md(read(t('docs/React.md', 'docs/React.fr.md')).split('\n').slice(4).join('\n'), t('docs/React.md', 'docs/React.fr.md'))], ['library', R[3][0], '', part(3) + `<h3>${t('Using the design system', 'Utiliser le design system')}</h3>` + md(D[4][1], ds)]]],
    ['Design', [['principles', t('Principles', 'Principes'), '', md(principles, ds) + `<h3>${D[2][0]}</h3>` + md(D[2][1], ds)], ['colors', t('Colors', 'Couleurs'), t('theme palette', 'thème palette'), colors], ['content', D[0][0], '', md(D[0][1], ds)]]],
    ...FAMILIES.map(([en, f, c]) => [t(en, f), c.map(x => [x.toLowerCase(), x, ALSO[x][+fr], component(x)])]),
    [t('Reference', 'Référence'), [['measurements', t('Measurements', 'Mesures'), '', guide(t('Measurements.md', 'Mesures.md')) + `<h3>${R[4][0]}</h3>` + part(4)], ['animations', 'Animations', '', guide(t('Motion.md', 'Mouvement.md'))], ['limitations', R[6][0], '', part(6)], ['changing', R[7][0], '', part(7)], ['licenses', R[8][0], '', part(8)]]],
  ];
  const all = nav.flatMap(s => s[1]), search = t('Search the docs', 'Chercher dans la doc');

  const html = `<!DOCTYPE html>
<html lang="${t('en', 'fr')}">
<!-- Page construite par docs/build.mjs : modifier les guides de design-system/, pas ce fichier -->
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${t('metro8 documentation', 'Documentation de metro8')}</title>
<meta name="description" content="${t('Documentation of metro8, the Metro design of Windows 8 in pure CSS: 30 components, colors, measurements and animations.', 'Documentation de metro8, le design Metro de Windows 8 en CSS pur : 30 composants, couleurs, mesures et animations.')}">
<link rel="alternate" hreflang="${t('fr', 'en')}" href="${t('fr.html', 'index.html?lang=en')}">
<script>
/* ${t('?lang= in the address, then the last choice, then the browser language', "?lang= dans l'adresse, puis le dernier choix, puis la langue du navigateur")} */
(() => { let saved; try { saved = localStorage.getItem('metro8-lang'); } catch {}
const asked = new URLSearchParams(location.search).get('lang'), known = l => l === 'fr' || l === 'en';
${fr ? "if (asked === 'en') location.replace('index.html?lang=en' + location.hash);" : "if ([asked, saved, ...navigator.languages.map(l => l.slice(0, 2).toLowerCase())].find(known) === 'fr') location.replace('fr.html' + location.hash);"} })();
</script>
<link rel="stylesheet" href="../metro8.css">
<link rel="stylesheet" href="docs.css">
<script src="../metro8-launch.js"></script>
<script src="../metro8-continuum.js"></script>
<script src="../metro8-panorama.js"></script>
<script src="../metro8-scroll.js" defer></script>
<script src="docs.js" defer></script>
</head>
<body class="m8" data-copied="${t('Copied', 'Copié')}" data-failed="${t('Copy failed', 'Copie impossible')}" data-light="${t('Light theme', 'Thème clair')}" data-dark="${t('Dark theme', 'Thème sombre')}">
<header class="d-head" data-m8-enter data-m8-turn>
  <a class="m8-back" href="../index.html?lang=${t('en', 'fr')}" aria-label="${t('Back to the demo', 'Retour à la démo')}"></a>
  <h1 class="m8-page-header">Documentation</h1>
  <div class="d-tools">
    <a href="${REPO}">GitHub</a>
    <button type="button" class="d-theme">${t('Light theme', 'Thème clair')}</button>
    <div class="d-langs">${fr ? '<span aria-current="true">FR</span><a href="index.html?lang=en" lang="en" aria-label="English">EN</a>' : '<a href="fr.html" lang="fr" aria-label="Français">FR</a><span aria-current="true">EN</span>'}</div>
  </div>
</header>
<div class="d-cols">
<nav class="d-nav" data-m8-enter data-m8-turn aria-label="Documentation">
  <div class="m8-search"><input type="search" placeholder="${search}" aria-label="${search}"><button type="button" aria-label="${t('Open the first result', 'Ouvrir le premier résultat')}"></button></div>
  <select class="m8-select d-pick" aria-label="${t('Page', 'Page')}">${nav.map(([g, p]) => `<optgroup label="${esc(g)}">${p.map(x => `<option value="${x[0]}">${esc(x[1])}</option>`).join('')}</optgroup>`).join('')}</select>
  <div class="d-list m8-scroll">
    <p class="d-none" role="status" hidden>${t('No result', 'Aucun résultat')}</p>
${nav.map(([g, p]) => `    <section><h2>${esc(g)}</h2>${p.map(x => `<a href="#${x[0]}"${x[2] ? ` data-also="${esc(x[2])}"` : ''}>${esc(x[1])}</a>`).join('')}</section>`).join('\n')}
  </div>
</nav>
<main class="d-main m8-scroll" data-m8-enter data-m8-turn>
${all.map((x, i) => `<article class="d-page" id="${x[0]}">\n<h2>${esc(x[1])}</h2>\n${x[3]}\n<div class="d-turn">${all[i - 1] ? `<a href="#${all[i - 1][0]}">${t('Previous: ', 'Précédent : ')}${esc(all[i - 1][1])}</a>` : '<span></span>'}${all[i + 1] ? `<a href="#${all[i + 1][0]}">${t('Next: ', 'Suivant : ')}${esc(all[i + 1][1])}</a>` : ''}</div>\n</article>`).join('\n')}
</main>
</div>
<p class="m8-tooltip d-said" role="status" hidden></p>
</body>
</html>
`;
  writeFileSync(new URL(fr ? 'docs/fr.html' : 'docs/index.html', root), html);
  return [all.length, html.length];
}
for (const fr of [false, true]) { const [pages, size] = build(fr); console.log(`docs/${fr ? 'fr' : 'index'}.html : ${pages} pages, ${Math.round(size / 1024)} Ko`); }
