import { chromium } from '@playwright/test';

const baseUrl = process.env.SCREENSHOT_URL ?? 'http://127.0.0.1:5173';

const browser = await chromium.launch();

async function capture(name, viewport, theme) {
  const page = await browser.newPage({ viewport });
  await page.addInitScript({
    content: `window.localStorage.setItem('liveops-theme', ${JSON.stringify(theme)});`,
  });
  await page.goto(baseUrl, { waitUntil: 'networkidle' });
  await page.waitForTimeout(300);
  await page.screenshot({
    path: `public/screenshots/${name}.png`,
    fullPage: true,
  });
  await page.close();
}

await capture('dashboard-desktop-dark', { width: 1440, height: 1100 }, 'dark');
await capture('dashboard-desktop-light', { width: 1440, height: 1100 }, 'light');
await capture('dashboard-mobile-dark', { width: 390, height: 1200 }, 'dark');
await capture('dashboard-mobile-light', { width: 390, height: 1200 }, 'light');

await browser.close();
