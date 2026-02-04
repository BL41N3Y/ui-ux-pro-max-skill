# UI/UX Pro Max Web App

A web interface for the UI/UX Pro Max design search toolkit.

## Quick Start

### 1. Install Dependencies

```bash
cd webapp
npm install
```

### 2. Run the Server

```bash
npm start
```

The app will be available at **http://localhost:3000**

### 3. Open in Browser

Navigate to `http://localhost:3000` and start searching!

## Features

- **Domain Search** - Search by design domain (styles, colors, typography, etc.)
- **Stack Search** - Search by framework (React, Vue, Next.js, Flutter, etc.)
- **Real-time Results** - Instant design recommendations from the knowledge database
- **Clean Web UI** - Beautiful, responsive interface

## Available Domains

- `product` - Product type recommendations
- `style` - UI styles with prompts and CSS keywords
- `typography` - Font pairings
- `color` - Color palettes
- `landing` - Landing page patterns
- `chart` - Chart types
- `ux` - UX best practices

## Available Stacks

React, Next.js, Vue, Nuxt.js, Svelte, Astro, HTML + Tailwind, SwiftUI, React Native, Flutter, shadcn/ui, Jetpack Compose

## How It Works

1. **Frontend** - HTML/CSS/JavaScript web interface
2. **Backend** - Node.js/Express server
3. **Search Engine** - Calls Python BM25 search from `src/ui-ux-pro-max/scripts/search.py`
4. **Database** - CSV knowledge bases in `src/ui-ux-pro-max/data/`

## API Endpoints

### Domain Search
```
POST /api/search
{
  "query": "modern dashboard",
  "domain": "style",
  "maxResults": 10
}
```

### Stack Search
```
POST /api/search-stack
{
  "query": "authentication form",
  "stack": "react",
  "maxResults": 10
}
```

### Get Available Domains
```
GET /api/domains
```

### Get Available Stacks
```
GET /api/stacks
```

## Requirements

- Node.js 14+ (for the Express server)
- Python 3.x (for the search engine)

## Troubleshooting

**"Python command not found"**
- Make sure Python 3 is installed: `python3 --version`
- On Windows, use `python` instead of `python3`

**"Port 3000 already in use"**
- Use a different port: `PORT=3001 npm start`

**"Module not found"**
- Run `npm install` in the webapp directory

## Development

To modify the web UI, edit `public/index.html`. The server will serve it automatically.

To add more search capabilities, modify `server.js` to add new API endpoints.

## License

MIT
