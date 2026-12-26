// Finding your way: a ruler of sections at the right edge, and a list behind a button on small screens.
import { gsap } from 'gsap';

// Section, name, and the timeline moment to land on (sections without one are ordinary pages).
const LIST = [['top', 'Opening', 0], ['teardown', 'Taking it apart', 1.25], ['body', 'The body', 13], ['brain', 'The brain', 17.4], ['sight', 'How it sees', 21.2], ['wiring', 'Wiring', 26.7],
  ['current', 'Power', 28.9, 'power'], ['physics', 'The physics'], ['maze', 'Solving a maze'], ['cost', 'Parts and cost', 35.8], ['closing', 'Closing', 40.75]];

let jump = null; // the 3D version replaces plain links with a jump to the right moment

export function startNav() {
  const live = () => document.documentElement.classList.contains('live');
  const make = () => '<ol>' + LIST.map(([id, name, , flat]) => `<li><a href="#${id}"${flat ? ` data-flat="${flat}"` : ''}><span>${name}</span></a></li>`).join('') + '</ol>';
  const ruler = document.createElement('nav');
  ruler.className = 'ruler'; ruler.setAttribute('aria-label', 'Sections'); ruler.innerHTML = make();
  const btn = document.createElement('button');
  btn.type = 'button'; btn.className = 'sections'; btn.textContent = 'Sections'; btn.setAttribute('aria-haspopup', 'dialog');
  const dlg = document.createElement('dialog');
  dlg.className = 'contents'; dlg.setAttribute('aria-label', 'Sections');
  dlg.innerHTML = `<div><button type="button" class="btn">Close</button><nav aria-label="Sections">${make()}</nav></div>`;
  document.querySelector('main').before(ruler, btn);
  document.body.append(dlg);

  btn.onclick = () => { dlg.showModal(); dlg.querySelector('[aria-current]')?.focus(); };
  dlg.querySelector('button').onclick = () => dlg.close();
  dlg.addEventListener('click', (e) => { if (e.target === dlg) dlg.close(); });

  const target = (id) => { const s = LIST.find((x) => x[0] === id); return s && document.getElementById(!live() && s[3] ? s[3] : id); };
  const open = (id) => {
    const el = target(id), s = LIST.find((x) => x[0] === id);
    if (!el) return;
    if (jump) jump(s[2], el); else el.scrollIntoView();
    el.setAttribute('tabindex', '-1'); el.focus({ preventScroll: true });
  };
  for (const a of document.querySelectorAll('.ruler a, .contents a, a[href="#top"]')) a.addEventListener('click', (e) => {
    if (e.ctrlKey || e.metaKey || e.shiftKey) return;
    e.preventDefault(); if (dlg.open) dlg.close();
    const id = a.hash.slice(1);
    if (location.hash !== a.hash) history.pushState(null, '', a.hash);
    open(id);
  });
  addEventListener('popstate', () => open(location.hash.slice(1) || 'top'));

  // Mark the section in the middle of the window.
  let now = -1, y0 = scrollY, due = false, timer;
  const links = [ruler, dlg].map((n) => [...n.querySelectorAll('a')]);
  const mark = () => {
    due = false;
    let i = 0, flat = false;
    LIST.forEach(([id], k) => { const el = target(id); if (el && el.getBoundingClientRect().top <= innerHeight * 0.5) i = k; });
    for (const f of document.querySelectorAll('.flat')) { const r = f.getBoundingClientRect(); if (r.top < 60 && r.bottom > 60) flat = true; }
    const down = scrollY > y0; y0 = scrollY;
    // On small screens the button steps aside while you read down a page of text.
    btn.classList.toggle('show', scrollY > innerHeight * 0.5 && !(down && flat));
    if (i === now) return;
    const first = now < 0; now = i;
    for (const set of links) set.forEach((a, k) => (k === i ? a.setAttribute('aria-current', 'true') : a.removeAttribute('aria-current')));
    if (first) return;
    ruler.classList.add('tell'); clearTimeout(timer); timer = setTimeout(() => ruler.classList.remove('tell'), 1600);
  };
  const ask = () => { if (!due) { due = true; requestAnimationFrame(mark); } };
  addEventListener('scroll', ask, { passive: true }); addEventListener('resize', ask); mark();
}

// Called once the 3D version is running. goTo(t) puts page and robot at that moment at once.
export function linkNav(goTo) {
  const page = ['main', '#scene'];
  jump = (t, el) => {
    gsap.killTweensOf(page, 'opacity');
    gsap.to(page, { opacity: 0, duration: 0.16, ease: 'none', onComplete() {
      if (t === undefined) goTo(null, el); else goTo(t);
      gsap.to(page, { opacity: 1, duration: 0.4, ease: 'none', delay: 0.05, clearProps: 'opacity' });
    } });
  };
  const s = LIST.find((x) => '#' + x[0] === location.hash);
  if (s && s[0] !== 'top') { if (s[2] === undefined) goTo(null, document.getElementById(s[0])); else goTo(s[2]); }
}
