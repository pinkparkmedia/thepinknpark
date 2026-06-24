import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import { createClient } from '@libsql/client';
import dotenv from 'dotenv';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = process.env.PORT || 3000;

// Turso client setup
const client = createClient({
  url: process.env.TURSO_URL || process.env.TEAM_DB_URL,
  authToken: process.env.TURSO_AUTH_TOKEN || process.env.TEAM_DB_AUTH_TOKEN,
});

// Middleware
app.use(express.json());

// API Routes
app.get('/api/tools', async (req, res) => {
  try {
    const result = await client.execute("SELECT * FROM tools WHERE status = 'active' ORDER BY id DESC");
    res.json(result.rows);
  } catch (error) {
    console.error('Database query failed:', error);
    res.status(500).json({ error: 'Internal Server Error' });
  }
});

app.post('/api/track-click', async (req, res) => {
  const { tool_id, tool_name, affiliate_url, referral_source } = req.body;
  try {
    await client.execute({
      sql: "INSERT INTO clicks (tool_id, tool_name, affiliate_url, referral_source) VALUES (?, ?, ?, ?)",
      args: [tool_id, tool_name, affiliate_url, referral_source || 'web']
    });
    res.json({ success: true });
  } catch (error) {
    console.error('Failed to track click:', error);
    res.status(500).json({ error: 'Internal Server Error' });
  }
});

app.get('/api/tools/:id', async (req, res) => {
  const id = parseInt(req.params.id, 10);
  if (isNaN(id)) {
    return res.status(400).json({ error: 'Invalid ID' });
  }
  try {
    const result = await client.execute({
      sql: "SELECT * FROM tools WHERE id = ?",
      args: [id]
    });
    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'Tool not found' });
    }
    res.json(result.rows[0]);
  } catch (error) {
    console.error('Database query failed:', error);
    res.status(500).json({ error: 'Internal Server Error' });
  }
});

app.get('/api/spotlight', async (req, res) => {
  try {
    const result = await client.execute("SELECT * FROM spotlight_slots WHERE status = 'sold'");
    res.json(result.rows);
  } catch (error) {
    console.error('Database query failed:', error);
    res.status(500).json({ error: 'Internal Server Error' });
  }
});

// Admin API Routes
app.get('/api/admin/stats/clicks', async (req, res) => {
  try {
    const result = await client.execute("SELECT tool_name, COUNT(*) as click_count FROM clicks GROUP BY tool_name ORDER BY click_count DESC");
    res.json(result.rows);
  } catch (error) {
    console.error('Failed to fetch click stats:', error);
    res.status(500).json({ error: 'Internal Server Error' });
  }
});

app.get('/api/admin/clicks', async (req, res) => {
  try {
    const result = await client.execute("SELECT * FROM clicks ORDER BY timestamp DESC LIMIT 100");
    res.json(result.rows);
  } catch (error) {
    console.error('Failed to fetch clicks:', error);
    res.status(500).json({ error: 'Internal Server Error' });
  }
});

app.get('/api/admin/tools', async (req, res) => {
  try {
    const result = await client.execute("SELECT * FROM tools ORDER BY id DESC");
    res.json(result.rows);
  } catch (error) {
    console.error('Database query failed:', error);
    res.status(500).json({ error: 'Internal Server Error' });
  }
});

// Serve built frontend statically
app.use(express.static(path.join(__dirname, 'dist')));

// Fallback for React Router HTML5 History API routing
app.get(/^.*/, (req, res) => {
  res.sendFile(path.join(__dirname, 'dist', 'index.html'));
});

app.listen(PORT, '0.0.0.0', () => {
  console.log(`Server listening on port ${PORT}`);
});
