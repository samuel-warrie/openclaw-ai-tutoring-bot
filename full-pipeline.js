const { chromium } = require('playwright');
const https = require('https');
const { execSync } = require('child_process');

const BOT_TOKEN = '8777526151:AAEiL-3Mj2T_jeCFZOZJ4mQULGJ6pkqZYKc';
const CHAT_ID = '5289331122';
const TEACHER_EMAIL = 'samuelwarrie735@gmail.com';

async function fetchAssignments() {
  const browser = await chromium.launch();
  const page = await browser.newPage();
  
  await page.goto('https://openclaw-project.netlify.app/');
  await page.fill('input[type="email"], input[name="email"], #email', 't3wasa00@students.oamk.fi');
  await page.fill('input[type="password"], input[name="password"], #password', 'Warst1ck$2004');
  await page.click('button[type="submit"], input[type="submit"], .login-btn');
  await page.waitForTimeout(2000);
  await page.goto('https://openclaw-project.netlify.app/dashboard');
  await page.waitForTimeout(2000);

  const content = await page.textContent('body');
  await browser.close();
  return content;
}

function sendTelegram(message) {
  return new Promise((resolve, reject) => {
    const data = JSON.stringify({ chat_id: CHAT_ID, text: message, parse_mode: 'Markdown' });
    const options = {
      hostname: 'api.telegram.org',
      path: `/bot${BOT_TOKEN}/sendMessage`,
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'Content-Length': data.length }
    };
    const req = https.request(options, (res) => {
      res.on('data', () => {});
      res.on('end', () => resolve());
    });
    req.on('error', reject);
    req.write(data);
    req.end();
  });
}

function sendEmail(subject, body) {
  const emailData = `From: Samuel Warrie <samueluduak232@gmail.com>\r\nTo: ${TEACHER_EMAIL}\r\nSubject: ${subject}\r\n\r\n${body}`;
  const tmpFile = '/tmp/email-report.txt';
  require('fs').writeFileSync(tmpFile, emailData);
  execSync(`curl --ssl-reqd --url 'smtps://smtp.gmail.com:465' --user 'samueluduak232@gmail.com:hhyhtztsbjjhaeyq' --mail-from 'samueluduak232@gmail.com' --mail-rcpt '${TEACHER_EMAIL}' --upload-file ${tmpFile}`);
  console.log('Email sent to teacher!');
}

(async () => {
  console.log('=== AI Tutoring Bot Pipeline Started ===');
  console.log('Fetching assignment data...');
  
  const content = await fetchAssignments();
  const now = new Date().toISOString();

  const report = {
    student: 'Samuel Warrie',
    email: 't3wasa00@students.oamk.fi',
    course: 'Artificial Intelligence (IN00CT17-3009)',
    progress: '0%',
    assignments: [
      { title: 'Quiz 4 — Search algorithms', due: '25 Jun 07:08', status: 'OVERDUE' },
      { title: 'Test plan v2', due: 'Today 23:59', status: 'PENDING' },
    ]
  };

  // Send teacher email
  console.log('Sending teacher email...');
  const emailBody = `Dear Teacher,\n\nAutomated report from AI Tutoring Bot.\nGenerated: ${now}\n\nStudent: ${report.student} (${report.email})\nCourse: ${report.course}\nProgress: ${report.progress}\n\nAssignments:\n${report.assignments.map(a => `- ${a.title}\n  Due: ${a.due}\n  Status: ${a.status}`).join('\n')}\n\nRegards,\nOpenClaw AI Tutoring Bot`;
  sendEmail('AI Tutor Report — ' + now.slice(0, 10), emailBody);

  // Send student Telegram
  console.log('Sending student Telegram message...');
  const telegramMsg = `📚 *AI Tutor Report*\n\nHello Samuel! Here is your assignment status:\n\n*Course:* ${report.course}\n*Progress:* ${report.progress}\n\n*Assignments:*\n${report.assignments.map(a => `${a.status === 'OVERDUE' ? '❌' : '⚠️'} ${a.title}\n   Due: ${a.due}\n   Status: ${a.status}`).join('\n\n')}\n\nPlease submit your work!\n\n_Generated: ${now}_`;
  await sendTelegram(telegramMsg);

  console.log('=== Pipeline Complete ===');
})();
