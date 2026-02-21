# Risk Intelligence Command Center

A portfolio-ready front-end project that simulates an analyst workflow for AI-powered risk intelligence. It focuses on turning complex risk signals into clear, actionable UI flows.

## Why This Project
Risk intelligence teams handle large volumes of alerts and evidence. This project showcases how a front-end can make those signals easy to triage, investigate, and document.

## What It Does
- **Overview Dashboard**: KPI cards, risk trend, and recent alerts
- **Alert Queue**: Filterable table with quick actions
- **Entity Profile**: Summary, evidence, and activity timeline
- **Case Timeline**: Event history and analyst notes

## Tech Stack
- Next.js (App Router)
- React
- TypeScript
- Tailwind CSS

## Getting Started
```bash
npm install
npm run dev
```
Then open `http://localhost:3000`.

## Routes
- `/` Overview dashboard
- `/alerts` Alert queue
- `/entity/ACME-042` Entity profile (sample)
- `/cases/CSE-981` Case timeline (sample)

## Project Structure
```
src/
  app/
    page.tsx
    alerts/page.tsx
    entity/[id]/page.tsx
    cases/[id]/page.tsx
  components/
    Sidebar.tsx
    Topbar.tsx
```

## Status
MVP scaffold complete. Next steps: mock data files, charts, and advanced table interactions.
