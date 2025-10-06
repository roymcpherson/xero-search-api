import express from 'express';
import fetch from 'node-fetch';

const app = express();
app.use(express.json());

const BING_API_KEY = process.env.BING_API_KEY;
const BING_ENDPOINT = "https://api.bing.microsoft.com/v7.0/search";

app.get('/search', async (req, res) => {
  const q = req.query.q;
  const limit = parseInt(req.query.limit) || 5;
  if (!q) return res.status(400).json({ error: "Missing query `q`" });

  const searchQuery = `site:central.xero.com ${q}`;
  const response = await fetch(`${BING_ENDPOINT}?q=${encodeURIComponent(searchQuery)}&count=${limit}`, {
    headers: { "Ocp-Apim-Subscription-Key": BING_API_KEY }
  });
  const data = await response.json();

  const results = (data.webPages?.value || []).map(item => ({
    title: item.name,
    url: item.url,
    snippet: item.snippet
  }));

  res.json({ results });
});

const PORT = process.env.PORT || 8080;
app.listen(PORT, () => console.log(`Xero Search API listening on port ${PORT}`));
