/*! metro8-react.js 1.0.0 : les transitions de metro8 avec React et React Router (facultatif).
 *  Demande React 18 ou plus et React Router 6.4 ou plus, avec BrowserRouter ou createBrowserRouter.
 *  Charge lui-meme metro8-continuum.js et metro8-launch.js : gardez les trois fichiers cote a cote.
 *  Licence MIT. Projet independant, sans lien avec Microsoft.
 *
 *  import { M8Link, M8Back } from './metro8/metro8-react.js';
 *  <M8Link className="m8-entry" to="/article/1"><span className="m8-entry-title">...</span></M8Link>   le titre s'envole
 *  <M8Link className="m8-tile m8-teal" to="/courrier">...</M8Link>                                     la tuile se retourne
 *  <M8Back to="/" aria-label="Retour" />   revient a la page d'avant ; le bouton Precedent du navigateur aussi
 *  Chaque page est un element .m8-page, .m8-hub-page, .m8-start ou .m8-panorama, avec son titre.
 */
import { createElement, forwardRef } from 'react';
import { useHref, useNavigate } from 'react-router';
import './metro8-continuum.js';
import './metro8-launch.js';

const web = typeof document !== 'undefined', { continuum: C, launch: L } = web ? window.metro8 : {};
const calm = web && matchMedia('(prefers-reduced-motion: reduce)'), wait = ms => new Promise(r => setTimeout(r, ms));
const LOAD = 5000, SEEK = 500; // attente au plus de la page suivante, puis du lien d'origine au retour
let run = 0, busy = false, clean = []; // le mouvement en cours, et ce qu'il faut defaire si on l'interrompt
let here = web && history.state?.m8Route || null; // ce que l'on sait de la page affichee, si elle vient d'un M8Link

const stop = () => { run++; busy = false; clean.splice(0).forEach(f => f()); };
const start = () => { stop(); busy = true; return run; };
const pageNow = () => [...document.querySelectorAll('.m8-page, .m8-start, .m8-hub-page, .m8-hub, .m8-panorama')].filter(e => !e.closest('.m8-snapshot') && !e.matches('.m8-hub-page .m8-hub') && e.getClientRects().length).pop();
const describe = page => { const title = C.titleOf(page); return { page, title, text: title === page ? '' : title.textContent.trim(), href: location.href }; };
const show = e => { e.style.visibility = ''; };
const zone = page => page.matches('.m8-hub-page') && page.querySelector('.m8-hub') || page; // ce qui defile dans la page
const scrolled = page => [scrollX, scrollY, zone(page).scrollLeft, zone(page).scrollTop];
const scroll = (page, [x, y, left, top]) => { scrollTo({ left: x, top: y, behavior: 'instant' }); zone(page).scrollTo({ left, top, behavior: 'instant' }); };
const focus = title => { title.tabIndex = -1; title.focus({ preventScroll: true }); };

// Attend que React ait fini : le test est refait a chaque changement de la page, avant que l'ecran soit redessine
const until = (test, limit) => new Promise(done => {
  let timer;
  const look = () => { const found = test(); if (found) end(found); return found; };
  const watch = new MutationObserver(look), end = x => { watch.disconnect(); clearTimeout(timer); done(x); };
  if (look()) return;
  timer = setTimeout(end, limit, null);
  watch.observe(document.body, { childList: true, subtree: true, characterData: true, attributes: true, attributeFilter: ['hidden', 'class'] });
});
const arrival = (old, titled) => until(() => {
  const page = location.href !== old.href && pageNow();
  if (!page) return null;
  const now = describe(page);
  return (now.text || !titled) && (page !== old.page || now.title !== old.title || now.text !== old.text) ? page : null;
}, LOAD);

// ---- aller : la page s'en va, le routeur change d'adresse, puis la nouvelle page arrive
const forward = async (item, go, keep) => {
  const me = start(), old = describe(pageNow() || document.body), from = scrolled(old.page), launch = item.matches('.m8-tile'), still = calm.matches;
  const mark = { kind: launch ? 'launch' : 'continuum', item: item.href, scroll: from }, small = C.titleOf(item);
  let layer, a, g;
  if (!still) {
    if (launch) {
      clean.push(() => { document.querySelectorAll('.m8-launch').forEach(e => e.remove()); show(item); });
      ({ layer } = await L.flip(item));
    } else {
      a = C.measure(small);
      g = C.ghost(small.textContent.trim(), a);
      g.style.color = a.color;
      document.body.append(g);
      small.style.visibility = 'hidden';
      clean.push(() => { g.remove(); show(small); });
      const back = await C.leave(item, old.page);
      if (me === run) clean.push(back); else back();
    }
    if (me !== run) { layer?.remove(); return; }
  }
  go();
  const [view] = await Promise.all([arrival(old, true), !still && launch && wait(L.HOLD)]);
  if (me !== run) return;
  if (!view) { stop(); return; } // la page n'est pas venue : on rend l'ecran comme il etait
  const title = C.titleOf(view);
  if (keep) {
    here = { ...mark, idx: history.state?.idx, text: title.textContent.trim() };
    history.replaceState({ ...history.state, m8Route: here }, '');
  } else here = null;
  scroll(view, [0, 0, 0, 0]);
  if (still) focus(title);
  else if (launch) {
    clean = [];
    show(item);
    await L.enter(view, layer, () => focus(title));
  } else {
    clean.splice(0).forEach(f => f());
    const big = C.measure(title);
    g = C.ghost(g.textContent, big);
    C.hold(g, a, big);
    document.body.append(g);
    clean.push(() => g.remove());
    await C.land(g, a, view, title, big);
    if (me === run) focus(title);
  }
  if (me === run) { clean = []; busy = false; }
};

// ---- retour : React remplace la page tout de suite, c'est donc une copie que l'on voit partir
const snapshot = page => {
  const r = page.getBoundingClientRect(), copy = page.cloneNode(true), box = document.createElement('div');
  const seen = page.querySelectorAll('*'), twin = copy.querySelectorAll('*');
  twin.forEach(e => { if (e.matches('input[type=radio]')) e.removeAttribute('name'); }); // sinon la copie decocherait l'original
  let color = '', inside = copy;
  for (let e = page; e && !color; e = e.parentElement) { const c = getComputedStyle(e).backgroundColor; if (!/, 0\)$|^transparent$/.test(c)) color = c; }
  Object.assign(copy.style, { position: 'absolute', left: r.left + 'px', top: r.top + 'px', width: r.width + 'px', height: r.height + 'px', margin: 0, boxSizing: 'border-box' });
  // les parents sont recopies, vides et sans effet sur la mise en page, pour garder les styles qui en dependent
  for (let e = page.parentElement; e && e !== document.body; e = e.parentElement) { const p = e.cloneNode(false); p.style.display = 'contents'; p.append(inside); inside = p; }
  box.className = 'm8-snapshot';
  box.setAttribute('aria-hidden', 'true');
  box.inert = true;
  box.append(inside);
  document.body.append(box);
  copy.scrollTo(page.scrollLeft, page.scrollTop);
  seen.forEach((e, i) => { if (e.scrollTop || e.scrollLeft) twin[i].scrollTo(e.scrollLeft, e.scrollTop); if (e.matches('select')) twin[i].selectedIndex = e.selectedIndex; });
  return { box, copy, color };
};
const origin = left => () => [...document.querySelectorAll('a[data-m8-route]')].find(e => e.href === left.item && e.getClientRects().length);
const backward = async (left, page) => {
  const me = start(), title = C.titleOf(page), big = C.measure(title), old = { ...describe(page), href: null };
  if (calm.matches) { // sans animation : on retrouve seulement sa place dans la liste
    const view = await arrival(old, false);
    if (me !== run) return;
    stop();
    if (view) { scroll(view, left.scroll); origin(left)()?.focus({ preventScroll: true }); }
    return;
  }
  const { box, copy, color } = snapshot(page);
  page.style.visibility = 'hidden';
  clean.push(() => box.remove(), () => show(page));
  const coming = arrival(old, false);
  if (left.kind === 'launch') {
    copy.style.backgroundColor = color;
    const view = await coming;
    if (me !== run) return;
    if (!view) { stop(); return; }
    show(page);
    scroll(view, left.scroll);
    origin(left)()?.focus({ preventScroll: true });
    // [Recons.] la page s'efface, les tuiles reviennent en grandissant
    view.querySelector('.m8-groups, .m8-hub, .m8-panorama-sections')?.animate([{ transform: 'scale(0.85)' }, { transform: 'none' }], { duration: 367, easing: L.EASE });
    await box.animate([{ opacity: 1 }, { opacity: 0 }], { duration: L.FADE, easing: 'linear', fill: 'forwards' }).finished;
  } else {
    const twin = C.titleOf(copy), g = C.ghost(left.text, big), hide = view => { if (me === run && view) { view.style.visibility = 'hidden'; clean.push(() => show(view)); } return view; };
    g.style.color = big.color;
    document.body.append(g);
    clean.push(() => g.remove());
    const list = C.blocks(copy, twin);
    twin.style.visibility = 'hidden';
    const [view] = await Promise.all([coming.then(hide), wait(C.turn(list, 'm8-anim-turnstile-back-out', C.OUT))]);
    if (me !== run) return;
    if (!view) { stop(); return; }
    box.remove();
    const item = await until(origin(left), SEEK);
    if (me !== run) return;
    show(page);
    show(view);
    scroll(view, left.scroll);
    if (item) await C.settle(g, big, item, view);
    else {
      const around = C.blocks(view), time = C.turn(around, 'm8-anim-turnstile-back', C.IN);
      g.animate([{ opacity: 1 }, { opacity: 0 }], { duration: C.OUT, easing: 'linear', fill: 'forwards' });
      await wait(time);
      C.rest(around, 'm8-anim-turnstile-back');
    }
  }
  if (me === run) stop();
};

// Ecoute avant le routeur, tant que la page que l'on quitte est encore la
if (web) addEventListener('popstate', () => {
  const left = here, page = pageNow(), moving = busy;
  here = history.state?.m8Route || null;
  if (moving) { stop(); return; }
  if (!left || !page || !(history.state?.idx < left.idx) || describe(page).text !== left.text) return;
  backward(left, page);
}, true);

// ---- les composants
const plain = (e, target) => !e.defaultPrevented && !e.button && !e.ctrlKey && !e.metaKey && !e.shiftKey && !e.altKey && (!target || target === '_self');
export const M8Link = forwardRef(function M8Link({ to, state, replace, onClick, target, ...others }, ref) {
  const href = useHref(to), navigate = useNavigate();
  return createElement('a', { ...others, ref, href, target, 'data-m8-route': '', onClick: e => {
    onClick?.(e);
    if (!plain(e, target)) return;
    e.preventDefault();
    if (busy) return;
    const item = e.currentTarget, go = () => navigate(to, { state, replace });
    if (item.href === location.href) go(); else forward(item, go, !replace);
  } });
});
export const M8Back = forwardRef(function M8Back({ to = '/', className = 'm8-back', onClick, target, ...others }, ref) {
  const href = useHref(to), navigate = useNavigate();
  return createElement('a', { ...others, className, ref, href, target, onClick: e => {
    onClick?.(e);
    if (!plain(e, target)) return;
    e.preventDefault();
    if (busy) return;
    if (history.state?.idx > 0) navigate(-1); else navigate(to, { replace: true }); // arrive directement sur la page : pas de page d'avant
  } });
});
