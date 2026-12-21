const express = require('express');
const cors = require('cors');
const fs = require('fs');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3001;

const PORTFOLIO_FILE = path.join(__dirname, 'data', 'portfolio.json');
const MESSAGES_FILE = path.join(__dirname, 'data', 'messages.json');

app.use(cors({
  origin: [
    'https://kevinjeromedavy.dev',
    'https://www.kevinjeromedavy.dev',
    'https://airtomcat.github.io',
    'http://localhost:5500',
    'http://127.0.0.1:5500'
  ]
}));
app.use(express.json({ limit: '50kb' }));

// Health check
app.get('/api/health', (_req, res) => {
  res.json({ status: 'ok', service: 'kevinjeromedavy-portfolio-api' });
});

// Serve portfolio cards, badges, and FAQs
app.get('/api/portfolio', (_req, res) => {
  try {
    const raw = fs.readFileSync(PORTFOLIO_FILE, 'utf-8');
    res.json(JSON.parse(raw));
  } catch (err) {
    res.status(500).json({ error: 'Failed to load portfolio data' });
  }
});

// Receive and store contact form submissions
app.post('/api/contact', (req, res) => {
  const name = String(req.body?.name || '').trim().slice(0, 120);
  const message = String(req.body?.message || '').trim().slice(0, 2000);

  if (!name || !message) {
    return res.status(400).json({ error: 'Name and message are required.' });
  }

  let messages = [];
  if (fs.existsSync(MESSAGES_FILE)) {
    try {
      messages = JSON.parse(fs.readFileSync(MESSAGES_FILE, 'utf-8'));
    } catch {
      messages = [];
    }
  }

  const entry = {
    id: Date.now().toString(36),
    name,
    message,
    receivedAt: new Date().toISOString()
  };

  messages.push(entry);
  fs.writeFileSync(MESSAGES_FILE, JSON.stringify(messages, null, 2));

  res.status(201).json({ ok: true, id: entry.id });
});

app.listen(PORT, () => {
  console.log(`Portfolio API running on http://localhost:${PORT}`);
});
