const { chromium } = require('playwright');

(async () => {
  const browser = await chromium.launch({ headless: true });
  const page = await browser.newPage();
  
  page.on('console', msg => {
    console.log(`[${msg.type()}] ${msg.text()}`);
  });

  page.on('pageerror', err => {
    console.error('[PAGE ERROR]', err);
  });

  console.log('Navigating to http://localhost:5173 ...');
  await page.goto('http://localhost:5173/');
  
  console.log('Waiting 6 seconds...');
  await page.waitForTimeout(6000);
  
  await browser.close();
  console.log('Done!');
})();
