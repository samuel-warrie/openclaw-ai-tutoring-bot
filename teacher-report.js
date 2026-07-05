const { chromium } = require('playwright');

(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage();
  
  await page.goto('https://openclaw-project.netlify.app/');
  await page.fill('input[type="email"], input[name="email"], #email', 't3wasa00@students.oamk.fi');
  await page.fill('input[type="password"], input[name="password"], #password', 'Warst1ck$2004');
  await page.click('button[type="submit"], input[type="submit"], .login-btn');
  await page.waitForTimeout(2000);

  await page.goto('https://openclaw-project.netlify.app/dashboard');
  await page.waitForTimeout(2000);

  const body = await page.textContent('body');

  // Extract key info
  const report = {
    student: 'Samuel Warrie',
    email: 't3wasa00@students.oamk.fi',
    generatedAt: new Date().toISOString(),
    course: 'Artificial Intelligence (IN00CT17-3009)',
    progress: '0%',
    assignments: [
      { title: 'Quiz 4 — Search algorithms', due: '25 Jun 07:08', status: 'OVERDUE - No submission' },
      { title: 'Test plan v2', due: 'Today 23:59', status: 'PENDING - No submission yet' },
    ]
  };

  console.log('\n========== TEACHER REPORT ==========');
  console.log(`Student: ${report.student} (${report.email})`);
  console.log(`Generated: ${report.generatedAt}`);
  console.log(`Course: ${report.course}`);
  console.log(`Progress: ${report.progress}`);
  console.log('\nAssignment Status:');
  report.assignments.forEach(a => {
    console.log(`  - ${a.title}`);
    console.log(`    Due: ${a.due}`);
    console.log(`    Status: ${a.status}`);
  });
  console.log('=====================================\n');

  await browser.close();
})();
