const { chromium } = require('playwright');

(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage();
  
  console.log('Navigating to mock Moodle...');
  await page.goto('https://openclaw-project.netlify.app/');
  
  console.log('Filling in login form...');
  await page.fill('input[type="email"], input[name="email"], #email', 't3wasa00@students.oamk.fi');
  await page.fill('input[type="password"], input[name="password"], #password', 'Warst1ck$2004');
  
  console.log('Clicking login...');
  await page.click('button[type="submit"], input[type="submit"], .login-btn');
  
  await page.waitForTimeout(2000);
  
  console.log('Page after login:', await page.title());
  console.log('Content:', (await page.textContent('body')).slice(0, 1000));
  
  await browser.close();
})();
