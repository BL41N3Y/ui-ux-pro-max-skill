# 🎨 UI/UX Pro Max Web App - Quick Start Guide

Your web app is ready! Here's how to get it running.

## Installation & Running

### Option 1: Using the Startup Script (Recommended)

**On Mac/Linux:**
```bash
cd webapp
./start.sh
```

**On Windows:**
```bash
cd webapp
start.bat
```

### Option 2: Manual Installation

```bash
cd webapp
npm install
npm start
```

### Option 3: Custom Port

```bash
PORT=8080 npm start
```

## What You Get

Once running, open your browser to **http://localhost:3000**

You'll see a beautiful web interface with:

✅ **Domain Search** - Search by UI style, colors, typography, etc.
✅ **Stack Search** - Search by framework (React, Vue, Next.js, Flutter, etc.)
✅ **Real-time Results** - Instant design recommendations
✅ **Clean UI** - Professional, responsive interface

## Features

### Search by Design Domain
- UI Styles (glassmorphism, brutalism, minimalism, etc.)
- Color Palettes (organized by product type)
- Typography (font pairings)
- Product Types (SaaS, e-commerce, portfolios)
- Landing Page Patterns
- Chart Types
- UX Best Practices

### Search by Framework/Stack
- React, Next.js, Vue, Nuxt.js, Svelte, Astro
- HTML + Tailwind
- SwiftUI, React Native, Flutter
- shadcn/ui, Jetpack Compose

## How It Works

1. **Frontend** → You enter a query in the web browser
2. **Backend** → Node.js Express server receives the request
3. **Search Engine** → Python BM25 search queries the CSV databases
4. **Results** → Formatted recommendations sent back to your browser

## Requirements

- **Node.js 14+** - Download from https://nodejs.org/
- **Python 3.x** - Download from https://www.python.org/

## Troubleshooting

### Port 3000 Already in Use?
```bash
PORT=3001 npm start
```

### Python Not Found?
Make sure Python 3 is installed and in your PATH:
```bash
python3 --version
```

### Dependencies Not Installing?
```bash
npm install --force
```

### Search Not Working?
Verify the search script path exists:
```bash
python3 src/ui-ux-pro-max/scripts/search.py "test" --domain style
```

## Architecture

```
Browser UI (HTML/CSS/JavaScript)
        ↓
Express Server (Node.js)
        ↓
Python Search Engine (BM25)
        ↓
CSV Databases (100+ design patterns)
```

## Development

- **Edit UI:** Modify `webapp/public/index.html`
- **Edit Backend:** Modify `webapp/server.js`
- **Add Endpoints:** Add to `server.js` routes section

Changes take effect when you restart the server.

## API Endpoints

If you want to use the API directly:

**Search by Domain:**
```bash
curl -X POST http://localhost:3000/api/search \
  -H "Content-Type: application/json" \
  -d '{"query":"dashboard","domain":"style","maxResults":10}'
```

**Search by Stack:**
```bash
curl -X POST http://localhost:3000/api/search-stack \
  -H "Content-Type: application/json" \
  -d '{"query":"form","stack":"react","maxResults":10}'
```

**Get Available Domains:**
```bash
curl http://localhost:3000/api/domains
```

**Get Available Stacks:**
```bash
curl http://localhost:3000/api/stacks
```

## Need Help?

Check the main README in the webapp folder for more info:
```bash
cat webapp/README.md
```

Happy designing! 🚀
