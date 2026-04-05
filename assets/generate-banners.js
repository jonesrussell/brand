const { chromium } = require('/home/jones/dev/me/node_modules/playwright');
const path = require('path');

const banners = [
  { template: 'linkedin-banner.html', output: 'linkedin-banner.png', width: 1584, height: 396, type: 'png' },
  { template: 'facebook-cover.html',  output: 'facebook-cover.jpg',  width: 820,  height: 312, type: 'jpeg' },
  { template: 'substack-cover.html',  output: 'substack-cover.png',  width: 1456, height: 816, type: 'png' },
];

(async () => {
  const browser = await chromium.launch();
  const dir = __dirname;

  for (const banner of banners) {
    const page = await browser.newPage();
    await page.setViewportSize({ width: banner.width, height: banner.height });
    await page.goto(`file://${path.join(dir, banner.template)}`, { waitUntil: 'load' });
    const opts = { path: path.join(dir, banner.output), type: banner.type };
    if (banner.type === 'jpeg') opts.quality = 95;
    await page.screenshot(opts);
    await page.close();
    console.log(`Generated: ${banner.output}`);
  }

  await browser.close();
})();
