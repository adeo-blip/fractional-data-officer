# Deploying Patapo AI to Vercel

This guide walks you through deploying the Patapo AI manufacturing intelligence portal to Vercel.

## Prerequisites

- A [Vercel account](https://vercel.com/signup) (free Hobby tier works)
- [Node.js 18+](https://nodejs.org/) installed locally
- The Vercel CLI (optional): `npm i -g vercel`

---

## Option A — Deploy via Vercel CLI (fastest)

1. **Extract the archive** you downloaded:
   ```bash
   tar xzf patapo-ai-vercel.tar.gz
   cd patapo-ai-vercel
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Log in to Vercel**:
   ```bash
   vercel login
   ```

4. **Deploy** (creates a preview URL):
   ```bash
   vercel
   ```
   Answer the prompts:
   - Set up and deploy? **Y**
   - Which scope? *(your account)*
   - Link to existing project? **N**
   - Project name: `patapo-ai`
   - Framework preset: **Next.js** (auto-detected)
   - Root directory: `./`
   - Build command: *(press Enter — defaults to `next build`)*
   - Output directory: *(press Enter)*
   - Override settings? **N**

5. **Set environment variables** (see [Environment Variables](#environment-variables) below):
   ```bash
   vercel env add ZAI_BASE_URL
   vercel env add ZAI_API_KEY
   vercel env add UPLOAD_DIR
   vercel env add DATABASE_URL
   ```
   Paste the values when prompted. Set them for **Production** environment.

6. **Deploy to production**:
   ```bash
   vercel --prod
   ```

Your site is now live at `https://patapo-ai.vercel.app` (or similar).

---

## Option B — Deploy via GitHub + Vercel Dashboard

1. **Extract and push to GitHub**:
   ```bash
   tar xzf patapo-ai-vercel.tar.gz
   cd patapo-ai-vercel
   git init
   git add .
   git commit -m "Initial commit: Patapo AI"
   # Create a repo on GitHub, then:
   git remote add origin https://github.com/<your-user>/patapo-ai.git
   git push -u origin main
   ```

2. **Import to Vercel**:
   - Go to [vercel.com/new](https://vercel.com/new)
   - Import your GitHub repository
   - Framework preset: **Next.js** (auto-detected)
   - Click **Deploy**

3. **Add environment variables**:
   - Go to Project Settings → Environment Variables
   - Add each variable from the [list below](#environment-variables)

4. **Redeploy** to apply the env vars:
   - Deployments → click the latest → **Redeploy**

---

## Environment Variables

Set these in Vercel → Project Settings → Environment Variables (Production environment):

| Variable | Value | Required? |
|---|---|---|
| `DATABASE_URL` | `file:./dev.db` | Yes (for build) |
| `UPLOAD_DIR` | `/tmp/upload` | Yes |
| `ZAI_BASE_URL` | Your Z.AI API base URL | Yes (for AI assistant) |
| `ZAI_API_KEY` | Your Z.AI API key | Yes (for AI assistant) |

### Finding your Z.AI credentials

The AI assistant uses the `z-ai-web-dev-sdk`. Locally, it reads credentials from a `.z-ai-config` file. To get the values for Vercel:

```bash
# Check these locations for your .z-ai-config file:
cat /etc/.z-ai-config       # system-wide
cat ~/.z-ai-config           # home directory
cat ./.z-ai-config           # project root
```

The file looks like:
```json
{
  "baseUrl": "https://api.z.ai/api/paas/v4",
  "apiKey": "sk-xxxxxxxxxxxxxxxxxxxxxxxx"
}
```

- Copy the `baseUrl` value → `ZAI_BASE_URL`
- Copy the `apiKey` value → `ZAI_API_KEY`

> **Note:** If you don't set `ZAI_BASE_URL` and `ZAI_API_KEY`, the AI assistant returns a fallback message instead of crashing. The rest of the app works fine.

---

## Login Credentials

The portal uses demo credentials:
- **Email:** `adeo@patapo.ai`
- **Password:** `patapo2025`

---

## Vercel Limitations & What Works

| Feature | Works on Vercel? | Notes |
|---|---|---|
| Login + portal UI | ✅ | Fully client-rendered |
| Dashboard, OEE/KPI charts | ✅ | Client-rendered with Recharts |
| Production data parsing | ✅ | Server-side API route |
| File upload dropzone | ⚠️ Ephemeral | Files save to `/tmp/upload` — **lost between requests** (Vercel serverless has no persistent filesystem) |
| AI assistant chat | ✅ With env vars | Requires `ZAI_BASE_URL` + `ZAI_API_KEY` |
| Daily briefing PDF | ❌ | Uses a Python script not included in this package |

### Making uploads persistent (optional upgrade)

For persistent file storage on Vercel, integrate [Vercel Blob](https://vercel.com/docs/storage/vercel-blob) or AWS S3:

1. Install: `npm install @vercel/blob`
2. Modify `src/app/api/data/upload/route.ts` to store files in Blob instead of the local filesystem
3. Modify `src/lib/data/productionParser.ts` to read from Blob URLs

This is optional — the app works without it (uploads are just temporary).

---

## Local Development

```bash
npm install
npm run dev
```

The app runs at `http://localhost:3000`.

For local AI assistant support, create a `.env.local` file:
```bash
cp .env.example .env.local
# Edit .env.local with your credentials
```

---

## Tech Stack

- **Framework:** Next.js 16 (App Router)
- **Language:** TypeScript
- **Styling:** Tailwind CSS 4 + shadcn/ui
- **Charts:** Recharts
- **State:** Zustand + React Query
- **AI:** z-ai-web-dev-sdk
