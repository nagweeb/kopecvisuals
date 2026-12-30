// One photo at a time: arrows, keys, swipe, and a link to each photo in the address bar.
export {};
const box = document.querySelector<HTMLDialogElement>('.view')!, img = box.querySelector('img')!, links = [...document.querySelectorAll<HTMLAnchorElement>('[data-photo]')];
const q = (s: string) => box.querySelector<HTMLElement>(s)!; let at = 0;
const warm = (i: number) => { new Image().src = links[(i + links.length) % links.length].href; };
const show = (i: number) => {
  at = (i + links.length) % links.length; const a = links[at], thumb = a.querySelector('img')!;
  img.style.backgroundImage = `url("${thumb.currentSrc || thumb.src}")`; img.removeAttribute('src'); img.src = a.href; img.alt = thumb.alt; img.width = Number(a.dataset.w); img.height = Number(a.dataset.h);
  q('[data-cap]').textContent = a.dataset.note!; q('[data-count]').textContent = `${at + 1} of ${links.length}`; q('[data-say]').textContent = `${thumb.alt}. Photo ${at + 1} of ${links.length}`;
  history.replaceState(null, '', `#${a.dataset.photo}`); warm(at + 1); warm(at - 1);
};
const open = (i: number) => { show(i); if (!box.open) { box.showModal(); document.documentElement.style.overflow = 'hidden'; } };
links.forEach((a, i) => a.addEventListener('click', (e) => { if (e.metaKey || e.ctrlKey || e.shiftKey) return; e.preventDefault(); open(i); }));
box.addEventListener('close', () => { document.documentElement.style.overflow = ''; history.replaceState(null, '', location.pathname + location.search); links[at].focus({ preventScroll: true }); links[at].scrollIntoView({ block: 'nearest' }); });
q('[data-close]').addEventListener('click', () => box.close());
box.querySelectorAll<HTMLElement>('[data-step]').forEach((b) => b.addEventListener('click', () => show(at + Number(b.dataset.step))));
box.addEventListener('keydown', (e) => { if (e.key === 'ArrowRight') show(at + 1); if (e.key === 'ArrowLeft') show(at - 1); });
box.addEventListener('click', (e) => { if (e.target instanceof HTMLElement && e.target.tagName === 'FIGURE') box.close(); });
let from: [number, number] | null = null;
box.addEventListener('touchstart', (e) => { from = e.touches.length === 1 ? [e.touches[0].clientX, e.touches[0].clientY] : null; }, { passive: true });
box.addEventListener('touchend', (e) => { if (!from || (window.visualViewport?.scale ?? 1) > 1.05) return; const t = e.changedTouches[0], x = t.clientX - from[0], y = t.clientY - from[1]; from = null; if (Math.abs(x) > 48 && Math.abs(x) > Math.abs(y) * 1.5) show(at + (x < 0 ? 1 : -1)); });
const asked = links.findIndex((a) => a.dataset.photo === location.hash.slice(1)); if (asked >= 0) open(asked);
