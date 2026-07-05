const { chromium } = require('playwright');

(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage();
  
  await page.goto('https://openclaw-project.netlify.app/');
  await page.fill('input[type="email"], input[name="email"], #email', 't3wasa00@students.oamk.fi');
  await page.fill('input[type="password"], input[name="password"], #password', 'Warst1ck$2004');
  await page.click('button[type="submit"], input[type="submit"], .login-btn');
  await page.waitForTimeout(2000);

  // Go to dashboard and get timeline/assignments
  await page.goto('https://openclaw-project.netlify.app/dashboard');
  await page.waitForTimeout(2000);
  await page.screenshot({ path: 'dashboard-enrolled.png' });

  console.log('=== DASHBOARD WITH ENROLLED COURSE ===');
  console.log(await page.textContent('body'));

  // Go to the course page
  await page.click('a:has-text("Artificial Intelligence"), a:has-text("IN00CT17")');
  await page.waitForTimeout(2000);
  await page.screenshot({ path: 'course-page.png' });
  
  console.log('\n=== COURSE PAGE ===');
  console.log(await page.textContent('body'));

  await browser.close();
})();
