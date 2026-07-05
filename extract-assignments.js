const { chromium } = require('playwright');

(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage();
  
  await page.goto('https://openclaw-project.netlify.app/');
  await page.fill('input[type="email"], input[name="email"], #email', 't3wasa00@students.oamk.fi');
  await page.fill('input[type="password"], input[name="password"], #password', 'Warst1ck$2004');
  await page.click('button[type="submit"], input[type="submit"], .login-btn');
  await page.waitForTimeout(2000);

  console.log('=== LOGGED IN AS:', await page.title(), '===');
  
  // Take a screenshot
  await page.screenshot({ path: 'dashboard.png' });
  console.log('Screenshot saved: dashboard.png');

  // Extract calendar events
  const content = await page.textContent('body');
  console.log('\n=== FULL PAGE CONTENT ===');
  console.log(content.slice(0, 2000));

  await browser.close();
})();
