const { chromium } = require('playwright');

(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage();
  
  await page.goto('https://openclaw-project.netlify.app/');
  await page.fill('input[type="email"], input[name="email"], #email', 't3wasa00@students.oamk.fi');
  await page.fill('input[type="password"], input[name="password"], #password', 'Warst1ck$2004');
  await page.click('button[type="submit"], input[type="submit"], .login-btn');
  await page.waitForTimeout(2000);

  // Click on My Courses
  await page.click('a:has-text("My courses"), a:has-text("Courses")');
  await page.waitForTimeout(2000);
  
  await page.screenshot({ path: 'courses.png' });
  console.log('=== COURSES PAGE ===');
  console.log(await page.textContent('body'));

  await browser.close();
})();
