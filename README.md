# APP Academic Daily Digest

A Vercel-ready Vite + React + TypeScript app converted from a TSX component.

## What this includes

- React/Vite frontend
- Vercel serverless API route at `/api/digest`
- Anthropic API key kept server-side using Vercel Environment Variables
- Safe placeholder for Google Drive export at `/api/export-drive`

## Local setup

```bash
npm install
cp .env.example .env.local
npm run dev
```

Add your Anthropic key to `.env.local`:

```bash
ANTHROPIC_API_KEY=your_key_here
```

## Deploy to Vercel

1. Create a new GitHub repository.
2. Upload/push this entire folder.
3. In Vercel, choose **Add New → Project**.
4. Import the GitHub repo.
5. Add an Environment Variable:
   - Name: `ANTHROPIC_API_KEY`
   - Value: your Anthropic API key
6. Deploy.

Vercel should auto-detect this as a Vite project.

## Important Google Drive note

The original TSX attempted to call Claude/Google Drive MCP directly from the browser. That is not production-safe and will not work reliably in a public deployed app. The Drive export button now calls `/api/export-drive`, which returns a clear setup error until Google OAuth/service-account access is added.

## Notion embedding

After Vercel gives you a URL, paste it into Notion using `/embed`.
