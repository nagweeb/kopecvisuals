// The picture shown when the link is shared: npm run build, then node scripts/og.mjs, then build again
import { chromium } from 'playwright-core'; import { serve } from './serve.mjs';
const site = await serve('dist', process.env.BASE_PATH ? `${process.env.BASE_PATH}/` : '/'), b = await chromium.launch({ channel: 'chrome', headless: true }), p = await b.newPage({ viewport: { width: 1200, height: 630 }, reducedMotion: 'reduce' });
await p.goto(site.url); await p.addStyleTag({ content: '.top, .say .btn { display: none !important } .hero { --y: 72px !important; --h: 630px !important } h1 span { animation: none !important }' }); await p.waitForTimeout(500);
await p.screenshot({ path: 'public/og.jpg', type: 'jpeg', quality: 86 }); await b.close(); site.close();
