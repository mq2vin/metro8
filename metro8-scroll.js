/*! metro8-scroll.js 1.0.0 : la barre de defilement de Windows 8 (facultatif).
 *  Invisible au repos, elle apparait par-dessus le contenu quand la souris bouge ou que la zone defile,
 *  puis s'efface au bout de 3 s. Au doigt, un simple repere de 4 px, efface au bout de 0,5 s.
 *  Mesures et delais : [Doc] "ScrollBar / ScrollViewer styles and templates", Microsoft Learn (Windows 8.x).
 *  Licence MIT. Projet independant, sans lien avec Microsoft.
 *
 *  <script src="metro8-scroll.js" defer></script>
 *  Zones prises en charge : la page si <body class="m8">, celles de la lib, et tout element .m8-scroll.
 */
(() => {
  if (typeof document === 'undefined') return; // charge cote serveur : rien a faire
  const ZONES = '.m8-start, .m8-hub, .m8-settings-content, .m8-menu, .m8-flyout, .m8-search-results, .m8-textarea, .m8-scroll';
  const SIZE = 17, BUTTON = 33, THUMB = 48, MOUSE = 3000, TOUCH = 500, STEP = 48;
  const root = document.documentElement, page = document.scrollingElement || root;
  const bars = new WeakMap(), shown = new Set();
  let input = '', where = null; // dernier moyen utilise ('mouse' ou 'touch'), et sur quel element

  const pageOn = () => (document.body.matches('.m8') || root.matches('.m8-scroll')) && !root.matches('.m8-no-scrollbar');
  const room = (el, v) => v ? el.scrollHeight - el.clientHeight : el.scrollWidth - el.clientWidth;
  const scrolls = (el, v) => {
    const o = getComputedStyle(el)[v ? 'overflowY' : 'overflowX'];
    return room(el, v) > 1 && (el === page ? o !== 'hidden' && o !== 'clip' : o === 'auto' || o === 'scroll');
  };
  const isZone = el => el === page ? pageOn() : el.matches?.(ZONES) && !el.matches('.m8-no-scrollbar');

  // Partie visible de la zone, en coordonnees de fenetre
  const box = el => {
    if (el === page) return [0, 0, root.clientWidth, root.clientHeight];
    const r = el.getBoundingClientRect(), x = r.left + el.clientLeft, y = r.top + el.clientTop;
    return [Math.max(0, x), Math.max(0, y), Math.min(root.clientWidth, x + el.clientWidth), Math.min(root.clientHeight, y + el.clientHeight)];
  };

  const place = b => {
    const [x0, y0, x1, y1] = box(b.el), both = scrolls(b.el, true) && scrolls(b.el, false);
    for (const v of [true, false]) {
      const a = b[v], len = v ? y1 - y0 : x1 - x0, across = v ? x1 - x0 : y1 - y0;
      a.node.hidden = !scrolls(b.el, v) || len < 2 * SIZE || across < 2 * SIZE;
      if (a.node.hidden) continue;
      const usable = len - (both && !b.touch ? SIZE : 0), ends = b.touch ? 0 : Math.min(BUTTON, usable / 3);
      const size = b.touch ? 4 : SIZE, total = v ? b.el.scrollHeight : b.el.scrollWidth, client = v ? b.el.clientHeight : b.el.clientWidth;
      const thumb = Math.min(usable - 2 * ends, Math.max(b.touch ? SIZE : THUMB, (usable - 2 * ends) * client / total));
      a.travel = usable - 2 * ends - thumb;
      const at = ends + a.travel * Math.min(1, Math.max(0, (v ? b.el.scrollTop : b.el.scrollLeft) / room(b.el, v)));
      // la barre verticale couvre aussi l'angle ; l'horizontale s'arrete avant
      const x = v ? x1 - size : x0, y = v ? y0 : y1 - size, area = v ? `width:${size}px;height:${len}px` : `width:${usable}px;height:${size}px`;
      a.node.style.cssText = `left:${x + a.dx}px;top:${y + a.dy}px;${area}`;
      // Un ancetre transforme (panneau anime) decale les elements fixes : on mesure l'ecart et on le retire
      const r = a.node.getBoundingClientRect();
      if (Math.abs(r.left - x) > 0.5 || Math.abs(r.top - y) > 0.5) {
        a.dx += x - r.left; a.dy += y - r.top;
        a.node.style.cssText = `left:${x + a.dx}px;top:${y + a.dy}px;${area}`;
      }
      a.thumb.style.cssText = v ? `top:${at}px;height:${thumb}px` : `left:${at}px;width:${thumb}px`;
      a.less.style.cssText = v ? `height:${ends}px` : `width:${ends}px`;
      a.more.style.cssText = v ? `top:${usable - ends}px;height:${ends}px` : `left:${usable - ends}px;width:${ends}px`;
    }
  };

  const hide = (b, now) => {
    if (!now && (b.drag || [b[true], b[false]].some(a => a.node.matches(':hover')))) { b.timer = setTimeout(hide, MOUSE, b); return; }
    for (const v of [true, false]) b[v].node.classList.remove('m8-visible');
    shown.delete(b);
  };
  const show = (el, touch) => {
    if (!scrolls(el, true) && !scrolls(el, false)) return;
    const b = bars.get(el) || make(el);
    b.touch = touch;
    for (const v of [true, false]) b[v].node.classList.toggle('m8-touch', touch);
    place(b);
    for (const v of [true, false]) b[v].node.classList.add('m8-visible');
    shown.add(b);
    clearTimeout(b.timer);
    b.timer = setTimeout(hide, touch ? TOUCH : MOUSE, b);
  };

  const make = el => {
    const b = { el }, host = el.closest('[popover], dialog') || document.body;
    const move = (v, d) => el.scrollBy({ [v ? 'top' : 'left']: d, behavior: 'instant' });
    for (const v of [true, false]) {
      const node = document.createElement('div');
      node.className = 'm8-scrollbar ' + (v ? 'm8-vertical' : 'm8-horizontal');
      node.setAttribute('aria-hidden', 'true');
      node.innerHTML = '<i class="m8-less"></i><i class="m8-thumb"></i><i class="m8-more"></i>';
      const [less, thumb, more] = node.children, a = b[v] = { node, less, thumb, more, travel: 0, dx: 0, dy: 0 };
      node.addEventListener('mousedown', e => e.preventDefault()); // garde le focus ou il est
      node.addEventListener('wheel', e => { e.preventDefault(); move(v, e.deltaY || e.deltaX); }, { passive: false });
      node.addEventListener('pointerdown', e => {
        if (e.button || e.pointerType === 'touch') return;
        const t = e.target, from = v ? e.clientY : e.clientX, start = v ? el.scrollTop : el.scrollLeft;
        let repeat;
        node.setPointerCapture(e.pointerId);
        t.classList.add('m8-pressed');
        b.drag = true;
        const drag = m => { if (a.travel > 0) el.scrollTo({ [v ? 'top' : 'left']: start + ((v ? m.clientY : m.clientX) - from) / a.travel * room(el, v), behavior: 'instant' }); };
        if (t === thumb) node.addEventListener('pointermove', drag);
        else {
          const step = () => {
            if (t === less || t === more) return move(v, t === less ? -STEP : STEP);
            const r = thumb.getBoundingClientRect(), side = from < (v ? r.top : r.left) ? -1 : from > (v ? r.bottom : r.right) ? 1 : 0;
            if (side) move(v, side * (v ? el.clientHeight : el.clientWidth)); // clic dans la piste : une page
          };
          step();
          repeat = setTimeout(() => { repeat = setInterval(step, 50); }, 400);
        }
        node.addEventListener('lostpointercapture', () => {
          clearTimeout(repeat); clearInterval(repeat);
          node.removeEventListener('pointermove', drag);
          t.classList.remove('m8-pressed');
          b.drag = false;
          show(el, false);
        }, { once: true });
      });
      host.append(node);
    }
    // Molette verticale dans une zone horizontale, comme -ms-scroll-translation dans WinJS ; la page reprend la main au bout
    if (el !== page) el.addEventListener('wheel', e => {
      if (e.ctrlKey || e.shiftKey || e.deltaX || !e.deltaY || scrolls(el, true) || !scrolls(el, false)) return;
      if (e.deltaY > 0 ? el.scrollLeft < room(el, false) - 1 : el.scrollLeft > 0) { if (e.cancelable) e.preventDefault(); move(false, e.deltaY * (e.deltaMode ? 40 : 1)); }
    }, { passive: false });
    bars.set(el, b);
    return b;
  };

  const zoneOf = el => {
    while (el && !(isZone(el) && el !== page && (scrolls(el, true) || scrolls(el, false)))) el = el.parentElement;
    return el;
  };

  // La zone sous la souris ; celle de la page seulement s'il n'y en a pas d'autre, ou pres du bord de la fenetre
  let frame = 0, last;
  const look = () => {
    frame = 0;
    const t = last.target;
    if (!(t instanceof Element) || t.closest('.m8-scrollbar')) return;
    const el = zoneOf(t);
    if (el) show(el, false);
    if (pageOn() && (!el || last.clientX >= root.clientWidth - SIZE)) show(page, false);
  };
  addEventListener('pointermove', e => {
    if (e.pointerType === 'touch') return;
    // Au chargement et quand la page bouge sous elle, le navigateur simule un mouvement de souris : il ne compte pas
    const moved = last && (last.screenX !== e.screenX || last.screenY !== e.screenY);
    last = e;
    if (moved) { input = 'mouse'; where = e.target; frame ||= requestAnimationFrame(look); }
  }, { passive: true });
  addEventListener('pointerdown', e => { input = e.pointerType === 'touch' ? 'touch' : 'mouse'; where = e.target; }, { passive: true, capture: true });
  for (const type of ['wheel', 'keydown']) addEventListener(type, e => { input = 'mouse'; where = e.target; }, { passive: true, capture: true });
  // La molette peut tourner avant que la souris ait bouge : la zone est alors preparee ici, a temps pour ce premier cran
  addEventListener('wheel', e => { const el = e.target instanceof Element && zoneOf(e.target); if (el && !bars.has(el)) make(el); }, { passive: true, capture: true });
  document.addEventListener('scroll', e => {
    const el = e.target === document ? page : e.target;
    // Un defilement lance par un script, ailleurs que la ou l'on agit, ne montre rien
    if (input && isZone(el) && (el === page || el.contains(where))) show(el, input === 'touch');
    shown.forEach(place);
  }, { passive: true, capture: true });
  addEventListener('resize', () => shown.forEach(place));
  // Une page ouverte par-dessus (metro8-launch.js, metro8-continuum.js) rend la zone inerte : sa barre part tout de suite
  new MutationObserver(() => shown.forEach(b => { if (b.el.closest('[inert], [hidden]')) { clearTimeout(b.timer); hide(b, true); } })).observe(root, { subtree: true, attributeFilter: ['inert', 'hidden'] });

  root.setAttribute('data-m8-scroll', ''); // la feuille de style masque alors les barres du navigateur
})();
