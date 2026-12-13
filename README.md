# Patapo AI

Manufacturing intelligence portal for the Adeo textile plant in Arequipa, Perú. Upload production data files (.txt, .xls), visualize OEE and KPI dashboards, and chat with an AI assistant about your production metrics.

## Quick Start

```bash
npm install
npm run dev      # http://localhost:3000
```

Login: `adeo@patapo.ai` / `patapo2025`

## Deploy

See **[DEPLOY.md](./DEPLOY.md)** for step-by-step Vercel deployment instructions.

## Features

- **Dashboard** — Overall Equipment Effectiveness (OEE), availability, performance, quality metrics with trend charts
- **Projects** — Track production runs by line and product
- **Datasets** — Upload `.txt` / `.xls` manufacturing data files via drag-and-drop
- **AI Assistant** — Ask questions about your production data in English or Spanish
- **Reports** — Production summaries and analysis
- **Settings** — Configure data source paths and preferences

## Project Structure

```
src/
├── app/
│   ├── api/
│   │   ├── ai/chat/          # AI assistant (z-ai-web-dev-sdk)
│   │   └── data/             # Upload, production parsing, folder scan
│   ├── login/                # Login page
│   └── portal/               # Main portal with sidebar nav
├── components/
│   ├── ui/                   # shadcn/ui primitives
│   └── views/                # Dashboard, Projects, Datasets, Reports, Settings
├── lib/
│   └── data/
│       └── productionParser.ts  # Parses .txt/.xls production data
└── store/
    └── datasource.ts         # Zustand store for data source config
```

## Environment Variables

See [`.env.example`](./.env.example) for the full list. Key variables:

| Variable | Purpose |
|---|---|
| `DATABASE_URL` | Prisma (build-time only, not used at runtime) |
| `UPLOAD_DIR` | Where uploaded files are stored (`/tmp/upload` on Vercel) |
| `ZAI_BASE_URL` | Z.AI API base URL (for AI assistant) |
| `ZAI_API_KEY` | Z.AI API key (for AI assistant) |

## License

Private project.
