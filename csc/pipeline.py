# This file runs on CSC Puhti
# Load with: module load python-data
# Run with: python3 pipeline.py

import requests
import subprocess
from datetime import datetime

SUPABASE_URL = 'https://pcztdbrylkxsvsqoxwpd.supabase.co'
SUPABASE_KEY = 'YOUR_SUPABASE_KEY_HERE'
BOT_TOKEN = 'YOUR_BOT_TOKEN_HERE'
CHAT_ID = 'YOUR_CHAT_ID_HERE'
TEACHER_EMAIL = 'YOUR_TEACHER_EMAIL_HERE'
GMAIL_USER = 'YOUR_GMAIL_HERE'
GMAIL_APP_PASSWORD = 'YOUR_APP_PASSWORD_HERE'

HEADERS = {
    'apikey': SUPABASE_KEY,
    'Authorization': f'Bearer {SUPABASE_KEY}',
    'Content-Type': 'application/json'
}

def fetch_assignments():
    r = requests.get(f'{SUPABASE_URL}/rest/v1/assignments?select=*,courses(code,short_name)', headers=HEADERS)
    return r.json()

def send_telegram(message):
    url = f'https://api.telegram.org/bot{BOT_TOKEN}/sendMessage'
    r = requests.post(url, json={'chat_id': CHAT_ID, 'text': message, 'parse_mode': 'Markdown'})
    print('Telegram sent!' if r.ok else f'Telegram failed: {r.text}')

def send_email(subject, body):
    email_content = f'From: {GMAIL_USER}\r\nTo: {TEACHER_EMAIL}\r\nSubject: {subject}\r\n\r\n{body}'
    with open('/tmp/email.txt', 'w') as f:
        f.write(email_content)
    subprocess.run(['curl', '--ssl-reqd', '--url', 'smtps://smtp.gmail.com:465',
        '--user', f'{GMAIL_USER}:{GMAIL_APP_PASSWORD}',
        '--mail-from', GMAIL_USER, '--mail-rcpt', TEACHER_EMAIL,
        '--upload-file', '/tmp/email.txt'])
    print('Email sent!')

def main():
    print('=== AI Tutoring Bot Pipeline (CSC Puhti) ===')
    now = datetime.now().isoformat()
    assignments = fetch_assignments()
    assign_text = '\n'.join([f"- {a.get('title')} | Due: {a.get('due_at')} | Status: pending" for a in assignments])
    send_email(f'AI Tutor Report (CSC) — {now[:10]}', f'Dear Teacher,\n\nGenerated: {now}\n\nAssignments:\n{assign_text}\n\nRegards,\nOpenClaw AI Tutoring Bot')
    send_telegram(f'AI Tutor Report\n\nAssignments:\n{assign_text}\n\nGenerated: {now}')
    print('=== Pipeline Complete ===')

main()
