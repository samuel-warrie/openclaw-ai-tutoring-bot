const { chromium } = require('playwright');

(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage();
  await page.goto('https://openclaw-project.netlify.app/');
  const title = await page.title();
  console.log('Page title:', title);
  const content = await page.textContent('body');
  console.log('Page content preview:', content.slice(0, 500));
  await browser.close();
})();
