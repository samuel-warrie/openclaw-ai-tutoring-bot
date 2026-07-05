# OpenClaw AI Tutoring Bot

AI tutoring bot built with OpenClaw, Playwright, Telegram and deployed on CSC Puhti.

## What it does
- Fetches student assignment status from mock Moodle (Netlify + Supabase)
- Sends teacher report via email (Gmail SMTP)
- Sends student notification via Telegram
- Runs automatically every Monday at 8AM via cron (local + CSC Puhti)

## Tech Stack
- OpenClaw — AI agent framework
- Playwright — browser automation
- Google Gemini 2.5 Flash — LLM (free tier)
- Telegram Bot API — student notifications
- Gmail SMTP — teacher email reports
- CSC Puhti — supercomputer deployment
- Supabase — mock Moodle database

## Project Structure
- `full-pipeline.js` — main local pipeline
- `extract-assignments2.js` — Playwright data extraction
- `teacher-report.js` — teacher report generation
- `student-report-telegram.js` — Telegram notification
- `csc/pipeline.py` — CSC Puhti Python pipeline

## Course
Oulu University of Applied Sciences — Summer Project 2026
