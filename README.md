# Sola Tasting Tool

iPad-optimized coffee tasting and diagnosis tool for Sola café staff.

## Project structure

```
app/
  page.js              ← Full tasting tool UI
  api/
    diagnose/
      route.js         ← Server-side Anthropic API proxy (key stays hidden)
.env.example           ← Copy to .env.local with your real key
```

## Deploy to Vercel via v0

1. Open v0.dev and start a new project
2. Upload or paste these files
3. In Vercel project settings → Environment Variables, add:
   - Key: `ANTHROPIC_API_KEY`
   - Value: your key from console.anthropic.com
4. Deploy — done

## Local development

```bash
npm install
cp .env.example .env.local
# Add your key to .env.local
npm run dev
# Open http://localhost:3000
```

## How it works

- All UI and compass drawing runs client-side in the browser
- When a barista hits "Diagnose & fix", the request goes to `/api/diagnose`
- That server-side route adds the API key and calls Anthropic — the key never touches the browser
- Works on any iPad on any network with internet access
