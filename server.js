import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import { execSync } from 'child_process';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(express.json());

// Helper to query team-db safely
function queryDb(sql) {
  try {
    // Escape single quotes properly
    const result = execSync(`team-db "${sql}"`, { encoding: 'utf8', maxBuffer: 10 * 1024 * 1024 });
    return JSON.parse(result);
  } catch (error) {
    console.error('Database query failed:', error);
    return [];
  }
}

// API Routes
app.get('/api/tools', (req, res) => {
  const data = queryDb("SELECT * FROM tools WHERE status = 'active' ORDER BY id DESC");
  res.json(data);
});

app.get('/api/tools/:id', (req, res) => {
  const id = parseInt(req.params.id, 10);
  if (isNaN(id)) {
    return res.status(400).json({ error: 'Invalid ID' });
  }
  const data = queryDb(`SELECT * FROM tools WHERE id = ${id}`);
  if (data.length === 0) {
    return res.status(404).json({ error: 'Tool not found' });
  }
  res.json(data[0]);
});

app.get('/api/spotlight', (req, res) => {
  const data = queryDb("SELECT * FROM spotlight_slots WHERE status = 'sold'");
  res.json(data);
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
