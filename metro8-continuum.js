/*! metro8-continuum.js 1.0.0 : d'un titre de liste a sa page, dans l'esprit de Windows Phone (facultatif).
 *  1. tout pivote et s'efface, un bloc apres l'autre, sauf le titre choisi : [WinJS] turnstileForwardOut
 *  2. le titre s'envole, grandit et devient celui de la page : [Recons.], avec la duree et la courbe de [WinJS] continuumForwardIn
 *  3. le reste de la page pivote et arrive autour de lui : [WinJS] turnstileForwardIn
 *  Le retour joue la meme chose en sens inverse : [WinJS] turnstileBackwardOut et turnstileBackwardIn.
 *  Licence MIT. Projet independant, sans lien avec Microsoft.
 *
 *  <script src="metro8-continuum.js"></script>   dans <head>, apres la feuille de style, sans defer
 *  <button class="m8-entry" data-m8-continuum="article-1"><h2 class="m8-entry-title">...</h2>...</button>
 *      ouvre  <section class="m8-app" id="article-1" hidden>, dont le titre est .m8-page-header
 *  <a class="m8-entry" href="article.html" data-m8-continuum>  ouvre une autre page, qui charge aussi ce script
 *  <button class="m8-back" data-m8-return>  revient a la liste ; le bouton Precedent du navigateur aussi
 */
(() => {
  if (typeof document === 'undefined') return; // charge cote serveur : rien a faire
  const OUT = 128, IN = 300, STEP = 50, FLY = 350, HOME = 250, CURVE = 'cubic-bezier(0.33, 0.18, 0.11, 1)', KEY = 'metro8-continuum';
  const calm = matchMedia('(prefers-reduced-motion: reduce)'), wait = ms => new Promise(r => setTimeout(r, ms));
  const opened = []; // les pages ouvertes, la derniere au-dessus : { view, from, item, title, inert }
  let busy = false, running = Promise.resolve(); // le mouvement en cours

  // Apres un rechargement, aucune page n'est ouverte : on efface la trace gardee par le navigateur
  if (history.state?.m8Continuum) { const { m8Continuum, ...others } = history.state; history.replaceState(others, ''); }

  const titleOf = e => e.querySelector('[data-m8-title], .m8-entry-title, .m8-page-header, h1, h2, h3') || e;

  // ---- les blocs qui pivotent, de haut en bas ; seuls ceux que l'on voit comptent dans le decalage
  const blocks = (view, ...except) => {
    const chosen = [...view.querySelectorAll('[data-m8-turn]')], page = view.querySelector('.m8-page, .m8-hub-page, .m8-panorama') || view;
    const spread = e => e.matches('.m8-groups, .m8-entries, .m8-hub, .m8-hub-section, .m8-panorama-sections, .m8-panorama-section') ? [...e.children].flatMap(spread) : [e];
    return (chosen.length ? chosen : [...page.children].flatMap(spread)).filter(e => !except.includes(e) && !e.matches('script, style, template, .m8-app')).map(e => ({ e, r: e.getBoundingClientRect() }))
      .filter(({ r }) => r.width && r.bottom > 0 && r.top < innerHeight && r.left < innerWidth && r.right > 0).sort((a, b) => a.r.top - b.r.top || a.r.left - b.r.left);
  };
  const turn = (list, name, time) => {
    const pace = Math.min(1, 5 / Math.max(1, list.length - 1)); // au plus cinq crans de 50 ms en tout
    list.forEach(({ e, r }, i) => {
      e.style.setProperty('--m8-i', i * pace);
      e.style.setProperty('--m8-origin', `-40px ${innerHeight / 2 - r.top}px`);
      e.style.visibility = '';
      e.classList.add(name);
    });
    return time + STEP * pace * Math.max(0, list.length - 1);
  };
  const rest = (list, name) => list.forEach(({ e }) => { e.classList.remove(name); e.style.removeProperty('--m8-i'); e.style.removeProperty('--m8-origin'); });

  // ---- le titre volant : dessine a la taille de la page, puis reduit a celle de la liste
  const measure = e => {
    const c = getComputedStyle(e), r = e.getBoundingClientRect(), line = parseFloat(c.lineHeight) || r.height;
    return { x: r.left + parseFloat(c.paddingLeft), y: r.top + parseFloat(c.paddingTop) + line / 2, size: parseFloat(c.fontSize), line, width: r.width - parseFloat(c.paddingLeft) - parseFloat(c.paddingRight), wrap: c.whiteSpace, color: c.color, font: `${c.fontWeight} ${c.fontSize}/${line}px ${c.fontFamily}`, space: c.letterSpacing, features: c.fontFeatureSettings };
  };
  const ghost = (text, big) => {
    const g = document.createElement('div');
    g.className = 'm8-flying-title';
    g.setAttribute('aria-hidden', 'true');
    g.textContent = text;
    g.style.cssText = `font:${big.font};letter-spacing:${big.space};left:${big.x}px;top:${big.y - big.line / 2}px;width:${Math.ceil(big.width) + 1}px;white-space:${big.wrap};transform-origin:0 ${big.line / 2}px`;
    g.style.fontFeatureSettings = big.features;
    return g;
  };
  // x et taille suivent la courbe du continuum ; y part un peu plus tard, ce qui courbe la trajectoire
  const pose = (at, big) => ({ transform: `translateX(${at.x - big.x}px) scale(${at.size / big.size})`, color: at.color });
  const fly = (g, a, b, big, time) => Promise.all([
    g.animate([pose(a, big), pose(b, big)], { duration: time, easing: CURVE, fill: 'both' }).finished,
    g.animate([{ translate: `0 ${a.y - big.y}px` }, { translate: `0 ${b.y - big.y}px` }], { duration: time, easing: 'cubic-bezier(0.45, 0.1, 0.15, 1)', fill: 'both' }).finished,
  ]);
  const place = (g, a) => { g.style.color = a.color; return g; };
  const hold = (g, a, big) => { Object.assign(g.style, pose(a, big)); g.style.translate = `0 ${a.y - big.y}px`; };

  // ---- aller
  const land = async (g, a, view, title, big) => {
    const list = blocks(view, title);
    list.forEach(({ e }) => { e.style.visibility = 'hidden'; });
    title.style.visibility = 'hidden';
    const flight = fly(g, a, big, big, FLY);
    await wait(FLY * 0.45);
    const time = turn(list, 'm8-anim-turnstile', IN);
    await flight;
    title.style.visibility = '';
    g.remove();
    await wait(Math.max(0, time - FLY * 0.55));
    rest(list, 'm8-anim-turnstile');
  };
  const leave = async (item, from) => {
    const list = blocks(from, item), fade = item.animate([{ opacity: 1 }, { opacity: 0 }], { duration: OUT, easing: 'linear', fill: 'forwards' });
    await wait(turn(list, 'm8-anim-turnstile-out', OUT));
    return () => { rest(list, 'm8-anim-turnstile-out'); fade.cancel(); };
  };
  const open = async (item, view) => {
    busy = true;
    const from = item.closest('.m8-app') || item.closest('.m8-page, .m8-hub-page, .m8-panorama') || (document.querySelector('[data-m8-turn]') ? document.body : document.querySelector('main') || document.body), small = titleOf(item), title = titleOf(view), inert = view.inert;
    opened.push({ view, from, item, title, inert });
    view.style.zIndex = 900 + opened.length;
    history.pushState({ ...history.state, m8Continuum: opened.length }, '');
    const cover = () => { view.hidden = false; view.style.visibility = ''; view.inert = false; view.scrollTo(0, 0); if (!from.contains(view)) from.inert = true; };
    if (calm.matches) cover();
    else {
      view.style.visibility = 'hidden';
      view.hidden = false;
      view.scrollTo(0, 0);
      const a = measure(small), big = measure(title), g = ghost(small.textContent.trim(), big);
      hold(g, a, big);
      document.body.append(g);
      small.style.visibility = 'hidden';
      const back = await leave(item, from);
      cover();
      back();
      small.style.visibility = '';
      await land(g, a, view, title, big);
    }
    title.tabIndex = -1;
    title.focus({ preventScroll: true });
    busy = false;
  };

  // ---- retour
  const settle = async (g, big, item, from) => {
    const small = titleOf(item);
    small.style.visibility = 'hidden';
    const a = measure(small), around = blocks(from, item), time = turn(around, 'm8-anim-turnstile-back', IN);
    item.animate([{ opacity: 0 }, { opacity: 1 }], { duration: IN, easing: 'linear' });
    await fly(g, big, a, big, HOME);
    small.style.visibility = '';
    g.remove();
    item.focus({ preventScroll: true });
    await wait(Math.max(0, time - HOME));
    rest(around, 'm8-anim-turnstile-back');
  };
  const close = async quick => {
    const { view, from, item, title, inert } = opened.pop(), small = titleOf(item);
    const uncover = () => { view.hidden = true; view.style.zIndex = ''; view.inert = inert && view.hasAttribute('data-m8-behind'); if (!from.closest('[data-m8-behind]')) from.inert = false; };
    if (quick || calm.matches) { uncover(); if (!quick) item.focus({ preventScroll: true }); return; }
    busy = true;
    const big = measure(title), list = blocks(view, title), g = ghost(small.textContent.trim(), big);
    document.body.append(g);
    title.style.visibility = 'hidden';
    await wait(turn(list, 'm8-anim-turnstile-back-out', OUT));
    uncover();
    rest(list, 'm8-anim-turnstile-back-out');
    title.style.visibility = '';
    await settle(g, big, item, from);
    busy = false;
  };
  addEventListener('popstate', async () => {
    await running; // un retour demande pendant un mouvement attend sa fin
    const left = history.state?.m8Continuum || 0, gone = opened.length - left;
    while (opened.length > left) await (running = close(gone > 1)); // plusieurs pages d'un coup : sans animation
  });

  document.addEventListener('click', async e => {
    if (e.defaultPrevented) return;
    if (e.target.closest?.('[data-m8-return]') && opened.length) { e.preventDefault(); if (!busy) history.back(); return; }
    const item = e.target.closest?.('[data-m8-continuum]');
    if (!item) return;
    const view = item.dataset.m8Continuum && document.getElementById(item.dataset.m8Continuum);
    if (view) { e.preventDefault(); if (!busy) running = open(item, view); return; }
    if (!item.href || e.button || e.ctrlKey || e.metaKey || e.shiftKey || e.altKey || (item.target && item.target !== '_self') || calm.matches) return;
    e.preventDefault();
    if (busy) return;
    busy = true;
    const small = titleOf(item), a = measure(small);
    document.body.append(place(ghost(small.textContent.trim(), a), a));
    small.style.visibility = 'hidden';
    await leave(item, item.closest('.m8-app') || item.closest('.m8-page, .m8-hub-page, .m8-panorama') || document.body);
    try { sessionStorage.setItem(KEY, JSON.stringify({ ...a, text: small.textContent.trim(), at: Date.now() })); } catch {}
    location.href = item.href;
  });
  addEventListener('pageshow', e => {
    if (!e.persisted) return;
    document.querySelectorAll('.m8-anim-turnstile-out').forEach(x => x.classList.remove('m8-anim-turnstile-out'));
    document.querySelectorAll('.m8-flying-title').forEach(x => x.remove());
    document.querySelectorAll('[data-m8-continuum]').forEach(x => { titleOf(x).style.visibility = ''; });
    document.getAnimations().forEach(x => { if (x.effect?.getTiming().fill === 'forwards') x.cancel(); });
    busy = false;
  });

  // Pour metro8-react.js, qui change de page avec un routeur
  window.metro8 = { ...window.metro8, continuum: { titleOf, blocks, turn, rest, measure, ghost, hold, leave, land, settle, OUT, IN } };

  // ---- arrivee depuis la liste d'une autre page : le titre attend a sa place, puis s'envole
  let from = null;
  try { from = JSON.parse(sessionStorage.getItem(KEY)); sessionStorage.removeItem(KEY); } catch {}
  if (from && Date.now() - from.at < 10000 && !calm.matches && document.readyState === 'loading') {
    const root = document.documentElement;
    let g = place(ghost(from.text, from), from);
    root.classList.add('m8-arriving');
    root.append(g);
    document.addEventListener('DOMContentLoaded', async () => {
      await Promise.race([document.fonts.ready, wait(1000)]);
      const view = document.querySelector('.m8-page, .m8-hub-page, .m8-panorama') || document.body, title = titleOf(view), big = measure(title);
      g.remove();
      g = ghost(from.text, big);
      hold(g, from, big);
      root.append(g);
      const landing = land(g, from, view, title, big);
      root.classList.remove('m8-arriving');
      await landing;
    });
  }
})();
