// Comportement de la documentation. Sans ce script, toutes les pages s'affichent a la suite.
const $ = (s, e = document) => e.querySelector(s), $$ = (s, e = document) => [...e.querySelectorAll(s)];
const words = document.body.dataset, pages = $$('.d-page'), links = $$('.d-list a'), pick = $('.d-pick'), main = $('.d-main');
const keep = (k, v) => { try { localStorage.setItem(k, v); } catch {} };
const plain = s => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().trim();

// ---- une page a la fois, selon l'adresse
let first = true;
const turn = () => {
  const page = pages.find(p => p.id === location.hash.slice(1)) || pages[0], link = links.find(a => a.hash === '#' + page.id);
  pages.forEach(p => { p.hidden = p !== page; });
  links.forEach(a => a === link ? a.setAttribute('aria-current', 'page') : a.removeAttribute('aria-current'));
  pick.value = page.id;
  document.title = $(':scope > h2', page).textContent + ', metro8';
  $('.d-langs a').hash = page.id;
  main.scrollTop = 0;
  if (!first) {
    if (scrollY > 150) scrollTo(0, 0);
    page.classList.remove('m8-anim-enter-content'); void page.offsetWidth; page.classList.add('m8-anim-enter-content');
    setTimeout(() => page.classList.remove('m8-anim-enter-content'), 700);
    $(':scope > h2', page).focus({ preventScroll: true });
  }
  link.scrollIntoView({ block: 'nearest' });
  first = false;
};
$$('.d-page > h2').forEach(h => { h.tabIndex = -1; });
addEventListener('hashchange', turn);
pick.onchange = () => { location.hash = pick.value; };
turn();

// ---- recherche : d'abord les noms, puis les resumes, puis tout le texte
const index = links.map(a => { const p = document.getElementById(a.hash.slice(1)); return { a, name: plain(a.textContent + ' ' + (a.dataset.also || '')), lead: plain($('p', p)?.textContent || ''), text: plain(p.textContent) }; });
const box = $('.d-nav input');
box.oninput = () => {
  const q = plain(box.value), by = k => index.filter(x => q.split(/\s+/).every(w => x[k].includes(w)));
  const found = !q ? index : [by('name'), by('lead'), by('text')].find(l => l.length) || [];
  index.forEach(x => { x.a.hidden = !found.includes(x); });
  $$('.d-list section').forEach(s => { s.hidden = !$('a:not([hidden])', s); });
  $('.d-none').hidden = found.length > 0;
};
const goFirst = () => { const a = links.find(x => !x.hidden); if (a && box.value) location.hash = a.hash; };
box.onkeydown = e => { if (e.key === 'Enter') goFirst(); };
$('.d-nav .m8-search button').onclick = goFirst;

// ---- copier
const said = $('.d-said');
let quiet;
const copy = async (text, tell) => {
  try { await navigator.clipboard.writeText(text); tell(words.copied); } catch { tell(words.failed); }
};
$$('.d-code button').forEach(b => { const label = b.textContent; b.onclick = () => copy($('code', b.parentElement).textContent, m => { b.textContent = m; setTimeout(() => { b.textContent = label; }, 1500); }); });
$('.d-icons').onclick = e => {
  const b = e.target.closest('button');
  if (b) copy(`<span class="m8-icon m8-icon-${b.dataset.icon}" aria-hidden="true"></span>`, m => { said.textContent = m + ' : m8-icon-' + b.dataset.icon; said.hidden = false; clearTimeout(quiet); quiet = setTimeout(() => { said.hidden = true; }, 2000); });
};
$('#x-icons').oninput = e => { const q = plain(e.target.value); $$('.d-icons button').forEach(b => { b.hidden = !b.dataset.icon.includes(q); }); };

// ---- theme et langue
const theme = $('.d-theme');
const setTheme = light => { document.body.classList.toggle('m8-light', light); theme.textContent = light ? words.dark : words.light; };
let light = false;
try { light = localStorage.getItem('metro8-theme') === 'light'; } catch {}
setTheme(light);
theme.onclick = () => { light = !light; setTheme(light); keep('metro8-theme', light ? 'light' : 'dark'); };
$('.d-langs a').onclick = e => keep('metro8-lang', e.currentTarget.lang);

// ---- exemples
$$('[popover].m8-menu, [popover].m8-flyout').forEach(p => p.addEventListener('beforetoggle', e => {
  if (e.newState !== 'open') return;
  requestAnimationFrame(() => {
    const r = $(`[popovertarget="${p.id}"]`).getBoundingClientRect(), above = r.top - p.offsetHeight - 10 >= 0;
    p.classList.toggle('m8-below', !above);
    p.style.margin = 0;
    p.style.left = Math.min(r.left, innerWidth - p.offsetWidth - 10) + 'px';
    p.style.top = (above ? r.top - p.offsetHeight - 10 : r.bottom + 10) + 'px';
  });
}));
main.addEventListener('click', e => {
  const t = e.target.closest('button');
  if (!t) return;
  const pressed = a => t.setAttribute(a, t.getAttribute(a) !== 'true');
  if (t.dataset.dialog) document.getElementById(t.dataset.dialog).showModal();
  else if ('press' in t.dataset) pressed('aria-pressed');
  else if (t.closest('[data-select]')) pressed('aria-selected');
  else if (t.closest('[data-check]')) { $$('button', t.parentElement).forEach(x => x.setAttribute('aria-checked', x === t)); t.parentElement.hidePopover(); }
  else if (t.closest('.m8-navbar')) $$('button', t.parentElement).forEach(x => x === t ? x.setAttribute('aria-current', 'page') : x.removeAttribute('aria-current'));
  else if (t.closest('[data-flip]')) {
    const f = t.closest('[data-flip]'), c = f.dataset.flip.split(',');
    f.at = ((f.at || 0) + (t.matches('.m8-flip-next') ? 1 : c.length - 1)) % c.length;
    f.style.background = c[f.at];
  } else if (t.closest('[data-pivot]')) {
    const tabs = $$('button', t.parentElement), items = [...document.getElementById(t.parentElement.dataset.pivot).children];
    const from = tabs.findIndex(x => x.getAttribute('aria-selected') === 'true'), to = tabs.indexOf(t);
    if (from === to) return;
    tabs.forEach(x => x.setAttribute('aria-selected', x === t));
    items.forEach((x, i) => { x.hidden = i !== to; x.classList.remove('m8-anim-slide-left-in', 'm8-anim-slide-right-in'); });
    items[to].classList.add(to > from ? 'm8-anim-slide-left-in' : 'm8-anim-slide-right-in');
  } else if (t.dataset.anim) {
    const s = document.getElementById(t.closest('[data-anims]').dataset.anims), all = [...s.children], c = 'm8-anim-' + t.dataset.anim;
    all.forEach(x => { x.className = x.className.replace(/ ?m8-anim-[\w-]+/g, ''); void x.offsetWidth; x.classList.add(c); });
    clearTimeout(s.wait); s.wait = setTimeout(() => all.forEach(x => x.classList.remove(c)), 2000);
  }
});
