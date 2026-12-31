// One photo at a time: arrows, keys, swipe, zoom, and a link to each photo in the address bar.
export {};
const box = document.querySelector<HTMLDialogElement>('.view')!, img = box.querySelector('img')!, links = [...document.querySelectorAll<HTMLAnchorElement>('[data-photo]')];
const q = (s: string) => box.querySelector<HTMLElement>(s)!, zoomer = q('[data-zoom]'), copier = q('[data-copy]'), told = q('[data-told]'); let at = 0, clear = 0;

// Zoom: how much, and how far the photo is moved from the middle of the screen.
const most = 2.5; let z = 1, x = 0, y = 0;
/** The size of the photo as it is shown, without the empty space around it. */
const fit = () => { const w = Number(img.getAttribute('width')), h = Number(img.getAttribute('height')), s = Math.min(img.offsetWidth / w, img.offsetHeight / h); return { w: w * s, h: h * s }; };
const place = () => {
  const f = fit(), mx = Math.max(0, (f.w * z - img.offsetWidth) / 2), my = Math.max(0, (f.h * z - img.offsetHeight) / 2);
  if (z > 1) { x = Math.max(-mx, Math.min(mx, x)); y = Math.max(-my, Math.min(my, y)); }
  img.style.transform = z > 1 || x ? `translate(${x}px, ${y}px) scale(${z})` : '';
};
const zoom = (on: boolean, px = innerWidth / 2, py = innerHeight / 2) => {
  const r = img.getBoundingClientRect(), f = fit(), fx = (px - r.left - r.width / 2) / f.w, fy = (py - r.top - r.height / 2) / f.h;
  z = on ? most : 1; box.classList.toggle('zoomed', on); box.classList.toggle('bare', on);
  const now = fit(); x = on ? px - innerWidth / 2 - fx * now.w * z : 0; y = on ? py - innerHeight / 2 - fy * now.h * z : 0; place();
  zoomer.setAttribute('aria-pressed', String(on)); zoomer.setAttribute('aria-label', on ? 'Zoom out' : 'Zoom in');
};

const warm = (i: number) => { new Image().src = links[(i + links.length) % links.length].href; };
const tell = (text: string) => { told.textContent = text; clearTimeout(clear); clear = window.setTimeout(() => { told.textContent = ''; copier.classList.remove('copied'); }, 2600); };
const show = (i: number) => {
  const bare = box.classList.contains('bare') && z === 1; zoom(false); box.classList.toggle('bare', bare); told.textContent = ''; copier.classList.remove('copied');
  at = (i + links.length) % links.length; const a = links[at], thumb = a.querySelector('img')!;
  img.style.backgroundImage = `url("${thumb.currentSrc || thumb.src}")`; img.removeAttribute('src'); img.src = a.href; img.alt = thumb.alt; img.width = Number(a.dataset.w); img.height = Number(a.dataset.h);
  q('[data-cap]').textContent = a.dataset.note!; q('[data-where]').textContent = a.dataset.where ?? ''; q('[data-count]').textContent = `${at + 1} of ${links.length}`; q('[data-say]').textContent = `${thumb.alt}. Photo ${at + 1} of ${links.length}`;
  history.replaceState(null, '', `#${a.dataset.photo}`); warm(at + 1); warm(at - 1);
};
const open = (i: number) => { box.classList.remove('bare'); if (!box.open) { box.showModal(); document.documentElement.style.overflow = 'hidden'; } show(i); };
links.forEach((a, i) => a.addEventListener('click', (e) => { if (e.metaKey || e.ctrlKey || e.shiftKey) return; e.preventDefault(); open(i); }));
box.addEventListener('close', () => { zoom(false); document.documentElement.style.overflow = ''; history.replaceState(null, '', location.pathname + location.search); links[at].focus({ preventScroll: true }); links[at].scrollIntoView({ block: 'nearest' }); });
box.addEventListener('cancel', (e) => { if (z > 1) { e.preventDefault(); zoom(false); } });
q('[data-close]').addEventListener('click', () => box.close());
box.querySelectorAll<HTMLElement>('[data-step]').forEach((b) => b.addEventListener('click', () => show(at + Number(b.dataset.step))));
zoomer.addEventListener('click', () => zoom(z === 1));
copier.addEventListener('click', async () => {
  try { await navigator.clipboard.writeText(location.href); tell('Link copied'); copier.classList.add('copied'); } catch { tell('Copy the link from the address bar'); }
});
box.addEventListener('keydown', (e) => {
  const way = ({ ArrowRight: [1, 0], ArrowLeft: [-1, 0], ArrowDown: [0, 1], ArrowUp: [0, -1] } as Record<string, number[]>)[e.key];
  if (e.key === 'Tab' && z === 1) box.classList.remove('bare'); if (!way) return;
  if (z > 1) { e.preventDefault(); x -= way[0] * 120; y -= way[1] * 120; place(); } else if (way[0]) show(at + way[0]);
});

// Mouse: click to zoom, then the photo follows the pointer. A click beside the photo closes it.
let touched = 0;
box.addEventListener('click', (e) => {
  if (Date.now() - touched < 700) return; if (e.target === q('figure')) return box.close(); if (e.target !== img) return; if (z > 1) return zoom(false);
  const r = img.getBoundingClientRect(), f = fit(); if (Math.abs(e.clientX - r.left - r.width / 2) > f.w / 2 || Math.abs(e.clientY - r.top - r.height / 2) > f.h / 2) return box.close(); zoom(true, e.clientX, e.clientY);
});
box.addEventListener('pointermove', (e) => {
  if (e.pointerType !== 'mouse' || z === 1) return; const f = fit();
  x = (0.5 - e.clientX / innerWidth) * Math.max(0, f.w * z - innerWidth); y = (0.5 - e.clientY / innerHeight) * Math.max(0, f.h * z - innerHeight); place();
});

// Touch: swipe to the next photo, double tap to zoom, tap once to hide everything but the photo.
let from: { x: number; y: number; ox: number; oy: number; t: number } | null = null, lastTap = 0, tap = 0;
const pinched = () => (window.visualViewport?.scale ?? 1) > 1.05;
box.addEventListener('touchstart', (e) => { const t = e.touches[0]; from = e.touches.length === 1 && !pinched() && !(e.target as Element).closest('button') ? { x: t.clientX, y: t.clientY, ox: x, oy: y, t: Date.now() } : null; }, { passive: true });
box.addEventListener('touchmove', (e) => {
  if (!from) return; const dx = e.touches[0].clientX - from.x, dy = e.touches[0].clientY - from.y; box.classList.add('hold');
  if (z > 1) { x = from.ox + dx; y = from.oy + dy; } else x = Math.abs(dx) > Math.abs(dy) ? dx : 0; place();
}, { passive: true });
box.addEventListener('touchcancel', () => { from = null; box.classList.remove('hold'); if (z === 1) { x = 0; place(); } });
box.addEventListener('touchend', (e) => {
  touched = Date.now(); box.classList.remove('hold'); if (!from) return;
  const t = e.changedTouches[0], dx = t.clientX - from.x, dy = t.clientY - from.y, quick = Date.now() - from.t < 300; from = null;
  if (quick && Math.hypot(dx, dy) < 10) {
    clearTimeout(tap); if (z === 1) { x = 0; place(); }
    if (Date.now() - lastTap < 320) { lastTap = 0; zoom(z === 1, t.clientX, t.clientY); } else { lastTap = Date.now(); if (z === 1) tap = window.setTimeout(() => box.classList.toggle('bare'), 330); }
    return;
  }
  if (z > 1) return; x = 0; if (Math.abs(dx) > 48 && Math.abs(dx) > Math.abs(dy) * 1.5) show(at + (dx < 0 ? 1 : -1)); else place();
});
window.addEventListener('resize', place);
const asked = links.findIndex((a) => a.dataset.photo === location.hash.slice(1)); if (asked >= 0) open(asked);
