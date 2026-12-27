/*! metro8-panorama.js 1.0.2 : le Panorama de Windows Phone (facultatif).
 *  Les sections suivent le doigt et s'arretent a gauche de l'ecran ; apres la derniere revient la premiere.
 *  L'image de fond glisse moins vite que les sections, et le titre encore moins : [Doc] "Panorama control design guidelines".
 *  Un cran de molette, un geste du pave tactile ou une fleche du clavier : une section. Aucune dependance.
 *  Licence MIT. Projet independant, sans lien avec Microsoft.
 *
 *  <main class="m8-panorama">
 *    <img class="m8-panorama-image" src="fond.jpg" alt="">                    facultative
 *    <h1 class="m8-panorama-title">videotheque</h1>
 *    <div class="m8-panorama-sections">
 *      <section class="m8-panorama-section"><h2 class="m8-panorama-header">recents</h2>...</section>
 *    </div>
 *    <button class="m8-panorama-prev" aria-label="Section precedente"></button>   facultatives
 *    <button class="m8-panorama-next" aria-label="Section suivante"></button>
 *  </main>
 *  A chaque arrivee sur une section, l'element emet "m8-section", avec son rang dans event.detail.index.
 */
(() => {
  if (typeof document === 'undefined') return; // charge cote serveur : rien a faire
  const IMAGE = 0.3, TITLE = 0.2, DURATION = 550; // vitesses par rapport aux sections, duree d'un passage en ms
  const calm = matchMedia('(prefers-reduced-motion: reduce)');
  const found = document.getElementsByClassName('m8-panorama'), all = new WeakMap();
  const FIELDS = 'input, select, textarea, [contenteditable], [role=slider], .m8-scrollbar';

  const make = el => {
    const p = { n: 0, x: 0, step: 0, left: 0 };
    let frame = 0, hold = null, dragged = false, wheel = { end: -1e4 }, said = 0;
    const part = name => el.querySelector(':scope > .m8-panorama-' + name);
    const sections = () => [...part('sections')?.children || []];
    const loops = () => p.loop ?? sections().length > 2; // avec deux sections, on va de l'une a l'autre, sans boucle
    const last = () => Math.max(0, p.left + sections().length * p.step - el.clientWidth);
    const mod = (a, b) => ((a % b) + b) % b;
    // Sans boucle : la derniere section ou l'on peut aller, 0 si tout tient deja a l'ecran
    const most = () => p.step ? Math.max(0, Math.ceil(last() / p.step - 0.01)) : sections().length - 1;
    const keep = n => loops() ? n : Math.max(0, Math.min(most(), n));
    // Une fleche qui ne mene nulle part disparait, comme dans la FlipView de WinJS
    const arrows = () => {
      const prev = part('prev'), next = part('next'), focus = document.activeElement;
      if (prev) prev.hidden = !loops() && p.n <= 0;
      if (next) next.hidden = !loops() && p.n >= most();
      const other = focus === prev ? next : focus === next ? prev : null;
      if (focus?.hidden && other && !other.hidden) other.focus({ preventScroll: true }); // le clavier reste dans le panorama
    };

    // Place tout pour la position x, en pixels
    const place = x => {
      const list = sections(), title = part('title'), image = part('image'), total = list.length * p.step, end = total - p.step;
      p.x = x;
      let t = x, shift = -TITLE * x;
      if (loops()) {
        list.forEach((s, i) => { s.style.translate = `${mod(i * p.step - x + p.step, total) - p.step - i * p.step}px`; });
        t = mod(x, total);
        shift = -TITLE * t;
        if (t > end) { // de la derniere section a la premiere : le titre sort d'un cote et revient par l'autre
          const q = (t - end) / p.step, out = title ? title.offsetLeft + title.offsetWidth : 0;
          shift = q < 0.5 ? -TITLE * end - (out - TITLE * end) * q * 2 : el.clientWidth * (2 - 2 * q);
          t = end * (1 - q); // l'image, elle, revient en glissant
        }
      } else list.forEach(s => { s.style.translate = `${-x}px`; });
      if (title) title.style.translate = calm.matches ? '' : `${shift}px`;
      if (image) image.style.translate = calm.matches ? '' : `${-IMAGE * t}px`;
    };
    const chosen = () => getComputedStyle(el).getPropertyValue('--m8-panorama-step').trim();
    const target = n => loops() ? n * p.step : Math.min(n * p.step, last());
    const index = () => mod(p.n, sections().length || 1);
    const arrive = () => {
      const i = index();
      if (i === said) return;
      said = i;
      // On retrouve sa section en revenant sur la page [Doc]
      if (!el.closest('.m8-app')) history.replaceState({ ...history.state, m8Panorama: { ...history.state?.m8Panorama, [el.id]: i } }, '');
      el.dispatchEvent(new CustomEvent('m8-section', { bubbles: true, detail: { index: i } }));
    };
    p.index = index;
    p.go = (n, instant) => {
      p.n = n = keep(n);
      arrows();
      cancelAnimationFrame(frame);
      const from = p.x, to = target(n), begin = performance.now();
      if (instant || calm.matches || !p.step) { place(to); arrive(); return; }
      const next = now => {
        const k = Math.min(1, Math.max(0, (now - begin) / DURATION));
        place(from + (to - from) * (1 - (1 - k) ** 4));
        if (k < 1) frame = requestAnimationFrame(next); else arrive();
      };
      frame = requestAnimationFrame(next);
    };
    p.measure = () => {
      const box = part('sections'), list = sections();
      p.count = list.length;
      if (!list.length || !el.clientWidth) return;
      box.style.removeProperty('--m8-pano-step');
      // Largeurs lues dans le style : au centieme de pixel, et sans le decalage du moment
      const px = (e, name) => parseFloat(getComputedStyle(e)[name]) || 0, width = () => px(list[0], 'width') + px(list[0], 'marginLeft') + px(list[0], 'marginRight');
      const left = p.left = px(box, 'paddingLeft');
      // Dans une boucle, les autres sections doivent remplir l'ecran pendant que la premiere passe d'un cote a l'autre.
      // Trop etroites, elles sont elargies ; mais si la page a choisi --m8-panorama-step, sa valeur gagne et il n'y a pas de boucle
      p.chosen = chosen();
      const looped = loops(), least = Math.ceil((el.clientWidth - left) / (list.length - 1)), narrow = width() < least - 1;
      p.loop = list.length > 2 && !(narrow && p.chosen);
      if (p.loop && narrow) box.style.setProperty('--m8-pano-step', least + 'px');
      if (looped && !p.loop) p.n = mod(p.n, list.length);
      p.step = width();
      el.style.setProperty('--m8-panorama-travel', (loops() ? (list.length - 1) * p.step : last()) + 'px');
      cancelAnimationFrame(frame);
      box.scrollLeft = 0;
      p.n = keep(p.n);
      arrows();
      if (!hold) place(target(p.n));
    };

    // Molette : un cran, une section. Pave tactile : un geste, une section, meme si l'elan continue
    // Pose dans une page qui defile (un article, une doc), le panorama lui laisse la molette : la boucle n'a pas de fin pour la lui rendre
    const pageScrolls = () => {
      const root = document.scrollingElement, over = e => getComputedStyle(e).overflowY;
      for (let s = el.parentElement; s; s = s.parentElement) {
        const free = s === root ? !/hidden|clip/.test(over(root) + (over(root) === 'visible' ? over(document.body) : '')) : /auto|scroll/.test(over(s)) && s !== document.body;
        if (free && s.scrollHeight - s.clientHeight > s.clientHeight / 10) return true;
      }
      return false;
    };
    el.addEventListener('wheel', e => {
      if (e.ctrlKey || !p.step || !(loops() || most())) return;
      const side = Math.abs(e.deltaX) > Math.abs(e.deltaY) || e.shiftKey, d = side ? e.deltaX || e.deltaY : e.deltaY, force = Math.abs(d), way = Math.sign(d), now = e.timeStamp;
      if (!way) return;
      const same = now - wheel.end < 150 && way === wheel.way;
      if (!side) { // une section qui a du contenu plus bas defile d'abord
        let s = e.target instanceof Element ? e.target : null;
        while (s && s !== el && !(s.scrollHeight - s.clientHeight > 1 && /auto|scroll/.test(getComputedStyle(s).overflowY))) s = s.parentElement;
        const more = s && s !== el && (way > 0 ? s.scrollTop < s.scrollHeight - s.clientHeight - 1 : s.scrollTop > 0);
        if (more || (same && wheel.inside)) { wheel = { end: now, way, force, inside: true, taken: now }; if (!more) e.preventDefault(); return; }
        if (pageScrolls()) return;
      }
      e.preventDefault();
      const notch = e.deltaMode !== 0 || (!side && force >= 60 && Math.abs(e.wheelDeltaY || 0) % 120 === 0);
      const fresh = !same || (notch ? now - wheel.taken > 220 : force > wheel.force * 1.8 + 8 && now - wheel.taken > 350);
      wheel = { end: now, way, force, taken: fresh ? now : wheel.taken };
      if (fresh) p.go(p.n + way);
    }, { passive: false });

    // Souris, doigt ou stylet : la page suit, puis s'arrete sur la section la plus proche
    el.addEventListener('pointerdown', e => {
      dragged = false;
      if (e.button || !p.step || !(loops() || most()) || !(e.target instanceof Element) || e.target.closest(FIELDS)) return;
      cancelAnimationFrame(frame);
      hold = { id: e.pointerId, at: e.clientX, x: p.x, n: p.n, trail: [[e.timeStamp, e.clientX]] };
    });
    el.addEventListener('pointermove', e => {
      if (!hold || e.pointerId !== hold.id) return;
      const d = e.clientX - hold.at;
      if (!dragged && Math.abs(d) > 6) { dragged = true; el.setPointerCapture(e.pointerId); el.classList.add('m8-panning'); getSelection()?.removeAllRanges(); }
      if (!dragged) return;
      hold.trail = [...hold.trail.filter(([t]) => e.timeStamp - t < 100), [e.timeStamp, e.clientX]];
      place(loops() ? hold.x - d : Math.max(0, Math.min(last(), hold.x - d)));
    });
    const drop = e => {
      if (!hold || e.pointerId !== hold.id) return;
      const { at, n, trail: [[t, x]] } = hold, d = e.clientX - at;
      hold = null;
      el.classList.remove('m8-panning');
      if (!dragged) { if (p.x !== target(n)) p.go(n); return; }
      const speed = (e.clientX - x) / Math.max(16, e.timeStamp - t);
      let to = Math.round((p.x - speed * 160) / p.step);
      if (to === n && Math.abs(d) > 60) to -= Math.sign(d);
      p.go(to);
    };
    el.addEventListener('pointerup', drop);
    el.addEventListener('pointercancel', drop);
    el.addEventListener('dragstart', e => { if (hold) e.preventDefault(); });
    el.addEventListener('click', e => { if (dragged) { dragged = false; e.preventDefault(); e.stopPropagation(); } }, true);
    el.addEventListener('click', e => {
      const b = e.target.closest?.('.m8-panorama-prev, .m8-panorama-next');
      if (b) p.go(p.n + (b.matches('.m8-panorama-next') ? 1 : -1));
    });

    // Avec la touche Tab, la section qui recoit le focus vient se placer
    el.addEventListener('focusin', e => {
      const list = sections(), i = list.findIndex(s => s.contains(e.target));
      if (hold || i < 0 || !p.step || !e.target.matches(':focus-visible')) return;
      const r = e.target.getBoundingClientRect(), b = el.getBoundingClientRect();
      if (r.left < b.left || r.right > b.right) p.go(p.n + (loops() ? mod(i - p.n, list.length) : i - p.n));
    });

    const back = !el.closest('.m8-app') && history.state?.m8Panorama?.[el.id];
    if (back > 0) p.n = said = back;
    el.setAttribute('data-m8-ready', '');
    all.set(el, p);
    p.measure();
    new ResizeObserver(p.measure).observe(el);
    new MutationObserver(() => { if (chosen() !== p.chosen) p.measure(); }).observe(el, { attributeFilter: ['style', 'class'] });
  };

  // Les panoramas de la page, et ceux qu'un script ou React ajoute ensuite
  const look = () => {
    for (const el of found) {
      if (el.closest('.m8-snapshot')) continue; // copie faite par metro8-react.js
      const p = all.get(el);
      if (!p) { if (el.querySelector(':scope > .m8-panorama-sections > *')) make(el); } else if (p.count !== el.querySelector(':scope > .m8-panorama-sections')?.childElementCount) p.measure();
    }
  };
  const start = () => { look(); new MutationObserver(look).observe(document.documentElement, { childList: true, subtree: true }); };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();

  // Fleches du clavier : dans le panorama qui a le focus, ou celui de la page si rien n'a le focus
  document.addEventListener('keydown', e => {
    const d = { ArrowRight: 1, ArrowLeft: -1 }[e.key], t = e.target;
    if (!d || e.defaultPrevented || e.ctrlKey || e.altKey || e.metaKey || e.shiftKey || t.closest?.(FIELDS + ', [role=tablist], [role=menu], [role=listbox], [role=radiogroup]')) return;
    const el = t === document.body ? [...found].filter(x => x.getClientRects().length && !x.closest('[inert]')).pop() : t.closest?.('.m8-panorama'), p = all.get(el);
    if (p) { e.preventDefault(); p.go(p.n + d); }
  });

  window.metro8 = { ...window.metro8, panorama: { go: (el, n) => all.get(el)?.go(n), index: el => all.get(el)?.index() } };
})();
