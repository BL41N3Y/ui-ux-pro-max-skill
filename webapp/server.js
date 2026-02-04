const express = require('express');
const { execSync } = require('child_process');
const path = require('path');
const cors = require('cors');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());
app.use(express.static('public'));

const SCRIPT_PATH = path.join(__dirname, '..', 'src', 'ui-ux-pro-max', 'scripts', 'search.py');

// Search by domain
app.post('/api/search', (req, res) => {
  try {
    const { query, domain = 'style', maxResults = 10 } = req.body;

    if (!query) {
      return res.status(400).json({ error: 'Query is required' });
    }

    const cmd = `python3 "${SCRIPT_PATH}" "${query}" --domain ${domain} -n ${maxResults}`;
    const output = execSync(cmd, { encoding: 'utf8' });

    res.json({ success: true, results: output });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Search by stack
app.post('/api/search-stack', (req, res) => {
  try {
    const { query, stack = 'react', maxResults = 10 } = req.body;

    if (!query) {
      return res.status(400).json({ error: 'Query is required' });
    }

    const cmd = `python3 "${SCRIPT_PATH}" "${query}" --stack ${stack} -n ${maxResults}`;
    const output = execSync(cmd, { encoding: 'utf8' });

    res.json({ success: true, results: output });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Get available domains
app.get('/api/domains', (req, res) => {
  const domains = [
    'product',
    'style',
    'typography',
    'color',
    'landing',
    'chart',
    'ux'
  ];
  res.json({ domains });
});

// Get available stacks
app.get('/api/stacks', (req, res) => {
  const stacks = [
    'html-tailwind',
    'react',
    'nextjs',
    'astro',
    'vue',
    'nuxtjs',
    'nuxt-ui',
    'svelte',
    'swiftui',
    'react-native',
    'flutter',
    'shadcn',
    'jetpack-compose'
  ];
  res.json({ stacks });
});

app.listen(PORT, () => {
  console.log(`UI/UX Pro Max webapp running at http://localhost:${PORT}`);
  console.log(`Open your browser and navigate to http://localhost:${PORT}`);
});
