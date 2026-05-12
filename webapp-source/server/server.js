import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import path from 'path';
import { fileURLToPath } from 'url';
import { fetchBestAvailablePrices } from './priceSources.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const rootDir = path.resolve(__dirname, '..');
const distDir = path.join(rootDir, 'dist');
const indexHtml = path.join(distDir, 'index.html');

const app = express();
const port = Number(process.env.PORT || 8787);
const cacheMinutes = Number(process.env.PRICE_CACHE_MINUTES || 15);

app.use(cors());
app.use(express.json());

const cache = new Map();

function cacheKeyFromQuery(query) {
  return JSON.stringify({
    date: query.date || '',
    endDate: query.endDate || '',
    zone: query.zone || process.env.GME_ZONE || 'PUN',
    granularity: query.granularity || process.env.GME_GRANULARITY_TYPE || 'PT60'
  });
}

app.get('/api/health', (_, res) => {
  res.json({
    ok: true,
    service: 'bess-arbitraggio-webapp',
    mode: process.env.NODE_ENV || 'development',
    now: new Date().toISOString()
  });
});

app.get('/api/energy-prices', async (req, res) => {
  try {
    const now = Date.now();
    const maxAgeMs = cacheMinutes * 60 * 1000;
    const force = req.query.force === 'true';
    const key = cacheKeyFromQuery(req.query);
    const cached = cache.get(key);

    if (!force && cached && now - cached.timestamp < maxAgeMs) {
      return res.json({ ...cached.payload, cached: true });
    }

    const payload = await fetchBestAvailablePrices({
      date: req.query.date,
      endDate: req.query.endDate,
      zone: req.query.zone,
      granularity: req.query.granularity,
      offsetDays: req.query.offsetDays
    });

    const normalized = {
      ...payload,
      updatedAt: new Date().toISOString(),
      cached: false
    };

    cache.set(key, { timestamp: now, payload: normalized });
    return res.json(normalized);
  } catch (error) {
    return res.status(500).json({ error: error.message, updatedAt: new Date().toISOString() });
  }
});

// Produzione online: serve il frontend React già compilato da Vite.
app.use(express.static(distDir));

// Fallback SPA: ogni rotta non-API torna a index.html.
app.use((req, res, next) => {
  if (req.method !== 'GET' || req.path.startsWith('/api')) return next();
  return res.sendFile(indexHtml, (error) => {
    if (error) {
      res.status(404).send('Frontend non compilato. Esegui: npm run build');
    }
  });
});

app.listen(port, '0.0.0.0', () => {
  console.log(`BESS Arbitraggio online server listening on port ${port}`);
});
