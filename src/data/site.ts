/** Facts used across the site. Anything still unknown stays null and the page leaves it out. */
export const site = {
  name: 'Kopec Visuals',
  person: 'Logan Kopec',
  region: 'the DMV',
  email: 'lkopecack@gmail.com',
  /** Set to a number such as '555-555-0100' to show it on the Contact page. */
  phone: null as string | null,
  instagram: { handle: '@kopec.visuals', url: 'https://www.instagram.com/kopec.visuals/', message: 'https://ig.me/m/kopec.visuals' },
  description: 'Logan Kopec photographs and films sports, news and events in DC, Maryland and Virginia. See the portfolio and get in touch.',
  /** Set to true to open the site to Google, once Logan approves it. */
  live: false as boolean,
};
const base = import.meta.env.BASE_URL.replace(/\/$/, '');
export const url = (path = '/') => `${base}${path}`;
export const photo = (id: string, side: 640 | 1200 | 2000) => url(`/photos/${id}-${side}.webp`);
/** How wide a photo is at each size, so the browser can pick the right one. */
export const srcset = (p: { id: string; w: number; h: number }, sides: (640 | 1200 | 2000)[] = [640, 1200, 2000]) => sides.map((s) => `${photo(p.id, s)} ${Math.round(p.w * Math.min(1, s / Math.max(p.w, p.h)))}w`).join(', ');
