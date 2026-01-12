# SkillSprint

A lightweight **PWA (Progressive Web App)** you can run on desktop and install to your iPhone home screen.

## What’s included right now

- App shell with platform buttons (Salesforce active, others grayed out)
- Salesforce → Admin (ADM-201) module with:
  - Domain list + weights
  - Knowledge base (**Configuration & Setup** done; others ready for content)
  - 3 quizzes per domain, 5 questions each (**original questions**, not copied from any exam)
  - 60-question weighted practice exam
  - Progress tracking in `localStorage`

> **Important:** Practice questions are original and for study use. They are not “real exam questions”.

## Quick start (local)

```bash
npm install
npm run dev
```

## Install on iPhone (Add to Home Screen)

1. Run the app locally (it prints a LAN URL).
2. Open the LAN URL in **Safari** on your iPhone.
3. Share → **Add to Home Screen**.

## Build / Deploy

```bash
npm run build
npm run preview
```

Deploy the `dist/` folder to any static host (GitHub Pages, Netlify, Cloudflare Pages, etc.).

## Content editing

Salesforce Admin content:
- `src/data/salesforce_admin_201.json`

Generated on 2026-01-12.
