/*! metro8-launch.js 1.0.0 : ouvrir une page depuis sa tuile, comme dans Windows 8 (facultatif).
 *  1. la tuile se retourne et grandit jusqu'a remplir l'ecran ; au dos, l'ecran de demarrage (couleur et logo).
 *     [Recons.] Microsoft decrit cette animation sans en publier la duree, la courbe ni l'angle.
 *  2. l'ecran de demarrage se fond dans la page : [Doc] "Using animations in your app", [WinJS] crossFade, 167 ms.
 *  3. la page entre, un bloc apres l'autre : [Doc] "Animation patterns", [WinJS] enterPage.
 *  Licence MIT. Projet independant, sans lien avec Microsoft.
 *
 *  <script src="metro8-launch.js"></script>   dans <head>, apres la feuille de style, sans defer
 *  <button class="m8-tile m8-teal" data-m8-launch="mail">...</button>  ouvre  <section class="m8-app" id="mail" hidden>
 *  <a class="m8-tile m8-blue" href="page.html" data-m8-launch>...</a>  ouvre une autre page, qui charge aussi ce script
 *  <button class="m8-back" data-m8-home>  revient a l'ecran d'accueil ; le bouton Precedent du navigateur aussi
 */
(() => {
  if (typeof document === 'undefined') return; // charge cote serveur : rien a faire
  const FLIP = 550, HOLD = 250, FADE = 167, TURN = 'cubic-bezier(0.35, 0.3, 0.2, 1)', EASE = 'cubic-bezier(0.1, 0.9, 0.2, 1)', KEY = 'metro8-launch';
  const calm = matchMedia('(prefers-reduced-motion: reduce)'), wait = ms => new Promise(r => setTimeout(r, ms));
  const make = (cls, ...inside) => { const e = document.createElement('div'); e.className = cls; e.append(...inside); return e; };
  let busy = false, running = Promise.resolve(), now = null; // la page ouverte : { app, tile }

  // Apres un rechargement, aucune page n'est ouverte : on efface la trace gardee par le navigateur
  if (history.state?.m8Launch) { const { m8Launch, ...others } = history.state; history.replaceState(others, ''); }

  // ---- l'ecran de demarrage : couleur foncee de la tuile, logo au centre dans un cadre de 620 x 300 px
  const describe = tile => {
    const icon = tile.dataset.m8Logo || [...(tile.querySelector('.m8-icon')?.classList ?? [])].find(c => c.startsWith('m8-icon-'));
    return { color: tile.dataset.m8Color || getComputedStyle(tile).getPropertyValue('--m8-tile-dark').trim(), icon, text: icon ? '' : (tile.querySelector('.m8-tile-name')?.textContent || tile.getAttribute('aria-label') || '').trim() };
  };
  const splash = ({ color, icon, text }) => {
    const logo = make('m8-splash-logo');
    if (icon) { const i = document.createElement('span'); i.className = 'm8-icon ' + icon; logo.append(i); } else logo.textContent = text;
    const s = make('m8-splash', logo);
    s.style.backgroundColor = color;
    return s;
  };

  // ---- 1. la tuile se retourne et grandit
  const flip = async tile => {
    const r = tile.getBoundingClientRect(), w = innerWidth, h = innerHeight, look = describe(tile), copy = tile.cloneNode(true);
    copy.removeAttribute('id');
    copy.style.cssText = `width:${tile.offsetWidth}px;height:${tile.offsetHeight}px;transform:scale(${w / tile.offsetWidth},${h / tile.offsetHeight})`;
    const back = splash(look), card = make('m8-launch-card', make('m8-launch-front', copy), back), layer = make('m8-launch', card);
    layer.setAttribute('aria-hidden', 'true');
    layer.inert = true;
    document.body.append(layer);
    // la copie d'une tuile animee reprend la face que l'on voyait
    const seen = tile.getAnimations({ subtree: true }).filter(a => a.animationName);
    copy.getAnimations({ subtree: true }).forEach((a, i) => { if (seen[i]) a.currentTime = seen[i].currentTime; a.pause(); });
    tile.style.visibility = 'hidden';
    const x = r.left + r.width / 2 - w / 2, y = r.top + r.height / 2 - h / 2, sx = r.width / w, sy = r.height / h;
    await card.animate([
      { transform: `translate3d(${x}px, ${y}px, 0px) scale3d(${sx}, ${sy}, ${sx}) rotateY(0deg)` },
      { transform: 'translate3d(0px, 0px, 0px) scale3d(1, 1, 1) rotateY(-180deg)' },
    ], { duration: FLIP, easing: TURN, fill: 'forwards' }).finished;
    return { layer, look };
  };

  // ---- 2 et 3. le fondu, puis l'entree de la page
  const blocks = place => {
    const chosen = [...place.querySelectorAll('[data-m8-enter]')];
    if (chosen.length) return chosen.map(e => [e]);
    const page = place.querySelector('.m8-page, .m8-hub-page, .m8-panorama') || place, kids = [...page.children].flatMap(e => e.matches('.m8-groups, .m8-hub, .m8-panorama-sections') ? [...e.children] : [e]);
    const top = kids.filter(e => e.matches('.m8-back, .m8-page-header, .m8-panorama-title'));
    return [top, ...kids.filter(e => !top.includes(e)).map(e => [e])].filter(l => l.length);
  };
  const enter = async (place, layer, ready) => {
    const list = blocks(place), all = list.flat();
    if (layer) {
      all.forEach(e => { e.style.visibility = 'hidden'; });
      await layer.animate([{ opacity: 1 }, { opacity: 0 }], { duration: FADE, easing: 'linear', fill: 'forwards' }).finished;
      layer.remove();
      all.forEach(e => { e.style.visibility = ''; });
    }
    ready?.();
    list.forEach((l, i) => l.forEach(e => { e.style.setProperty('--m8-i', i); e.classList.add('m8-anim-enter-page'); }));
    setTimeout(() => all.forEach(e => { e.classList.remove('m8-anim-enter-page'); e.style.removeProperty('--m8-i'); }), 1400);
  };

  // ---- ouvrir et fermer
  const reveal = (app, tile) => {
    now = { app, tile };
    app.hidden = false;
    app.scrollTo(0, 0);
    // tout le reste de la page devient inerte, a chaque niveau jusqu'a <body>
    for (let e = app; e && e !== document.body; e = e.parentElement) for (const s of e.parentElement.children) {
      if (s !== e && !s.inert && !s.matches('script, style, .m8-launch, .m8-scrollbar')) { s.inert = true; s.setAttribute('data-m8-behind', ''); }
    }
  };
  const focus = e => e?.focus({ preventScroll: true });
  const open = async (tile, app) => {
    busy = true;
    history.pushState({ m8Launch: true }, '');
    const step = calm.matches ? null : await flip(tile);
    if (step) await wait(HOLD);
    reveal(app, tile);
    tile.style.visibility = '';
    const title = app.querySelector('h1, h2, .m8-page-header') || app;
    title.tabIndex = -1;
    await enter(app, step?.layer, () => focus(title));
    busy = false;
  };
  const close = async () => {
    if (!now) return;
    const { app, tile } = now, groups = tile?.closest('.m8-groups, .m8-hub, .m8-panorama-sections');
    now = null;
    document.querySelectorAll('[data-m8-behind]').forEach(e => { e.inert = false; e.removeAttribute('data-m8-behind'); });
    focus(tile);
    if (!calm.matches) {
      // [Recons.] la page s'efface, les tuiles reviennent en grandissant
      groups?.animate([{ transform: 'scale(0.85)' }, { transform: 'none' }], { duration: 367, easing: EASE });
      await app.animate([{ opacity: 1 }, { opacity: 0 }], { duration: FADE, easing: 'linear' }).finished;
    }
    app.hidden = true;
  };

  document.addEventListener('click', async e => {
    if (e.target.closest?.('[data-m8-home]') && now) { e.preventDefault(); history.back(); return; }
    const tile = e.target.closest?.('[data-m8-launch]');
    if (!tile || e.defaultPrevented) return;
    const app = tile.dataset.m8Launch && document.getElementById(tile.dataset.m8Launch);
    if (app) { e.preventDefault(); if (!busy && !now) running = open(tile, app); return; }
    if (!tile.href || e.button || e.ctrlKey || e.metaKey || e.shiftKey || e.altKey || (tile.target && tile.target !== '_self') || calm.matches) return;
    e.preventDefault();
    if (busy) return;
    busy = true;
    const { look } = await flip(tile);
    try { sessionStorage.setItem(KEY, JSON.stringify({ ...look, at: Date.now() })); } catch {}
    location.href = tile.href;
  });
  // metro8-continuum.js garde m8Launch dans l'historique : revenir d'un article ne ferme pas l'application
  // Un retour demande pendant l'ouverture attend sa fin.
  addEventListener('popstate', async () => { await running; if (!history.state?.m8Launch) close(); });
  // Retour du navigateur vers une page gardee en memoire : on retrouve l'ecran d'accueil
  addEventListener('pageshow', e => {
    if (!e.persisted) return;
    document.querySelectorAll('.m8-launch').forEach(x => x.remove());
    document.querySelectorAll('[data-m8-launch]').forEach(x => { x.style.visibility = ''; });
    busy = false;
  });

  // Pour metro8-react.js, qui change de page avec un routeur
  window.metro8 = { ...window.metro8, launch: { flip, enter, HOLD, FADE, EASE } };

  // ---- arrivee depuis la tuile d'une autre page : son ecran de demarrage, puis le fondu et l'entree
  let from = null;
  try { from = JSON.parse(sessionStorage.getItem(KEY)); sessionStorage.removeItem(KEY); } catch {}
  if (from && Date.now() - from.at < 10000 && !calm.matches && document.readyState === 'loading') {
    const layer = make('m8-launch', splash(from));
    layer.setAttribute('aria-hidden', 'true');
    document.documentElement.append(layer);
    document.addEventListener('DOMContentLoaded', async () => {
      await Promise.race([Promise.all([document.fonts.ready, wait(HOLD)]), wait(1500)]);
      enter(document.body, layer);
    });
  }
})();
