import express from 'express';
import path from 'path';
import fs from 'fs';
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
  const { tool_id, tool_name, affiliate_url, referrer } = req.body;
  const user_agent = req.headers['user-agent'];
  try {
    await client.execute({
      sql: "INSERT INTO click_logs (tool_id, tool_name, affiliate_url, referrer, user_agent) VALUES (?, ?, ?, ?, ?)",
      args: [tool_id, tool_name, affiliate_url, referrer || 'unknown', user_agent]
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

app.post('/api/spotlight/request', async (req, res) => {
  const { company_name, contact_email, package_selection, message, website_url } = req.body;
  try {
    await client.execute({
      sql: "INSERT INTO spotlight_requests (company_name, contact_email, package_selection, message, website_url) VALUES (?, ?, ?, ?, ?)",
      args: [company_name, contact_email, package_selection, message, website_url]
    });
    res.json({ success: true });
  } catch (error) {
    console.error('Failed to save spotlight request:', error);
    res.status(500).json({ error: 'Internal Server Error' });
  }
});

// Admin API Routes
app.post('/api/admin/login', (req, res) => {
  const { password } = req.body;
  const adminPassword = process.env.ADMIN_PASSWORD || 'PinkPark2026!';
  if (password === adminPassword) {
    res.json({ success: true });
  } else {
    res.status(401).json({ error: 'Invalid password' });
  }
});

app.get('/api/admin/stats', async (req, res) => {
  try {
    const totalClicks = await client.execute("SELECT COUNT(*) as count FROM click_logs");
    const clicksByTool = await client.execute("SELECT tool_name, COUNT(*) as count FROM click_logs GROUP BY tool_name ORDER BY count DESC LIMIT 10");
    const clicksByCategory = await client.execute("SELECT t.category, COUNT(c.id) as count FROM click_logs c JOIN tools t ON c.tool_id = t.id GROUP BY t.category ORDER BY count DESC");
    
    const clicksToday = await client.execute("SELECT COUNT(*) as count FROM click_logs WHERE created_at >= date('now')");
    const clicksThisWeek = await client.execute("SELECT COUNT(*) as count FROM click_logs WHERE created_at >= date('now', '-7 days')");
    const clicksThisMonth = await client.execute("SELECT COUNT(*) as count FROM click_logs WHERE created_at >= date('now', 'start of month')");

    const toolsByCategory = await client.execute("SELECT category, COUNT(*) as count FROM tools GROUP BY category");

    res.json({
      total: totalClicks.rows[0].count,
      byTool: clicksByTool.rows,
      byCategory: clicksByCategory.rows,
      today: clicksToday.rows[0].count,
      thisWeek: clicksThisWeek.rows[0].count,
      thisMonth: clicksThisMonth.rows[0].count,
      toolsByCategory: toolsByCategory.rows
    });
  } catch (error) {
    console.error('Failed to fetch admin stats:', error);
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

app.post('/api/admin/tools', async (req, res) => {
  const { name, company, category, description, features, pricing, website_url, affiliate_url, logo_url, status } = req.body;
  try {
    await client.execute({
      sql: "INSERT INTO tools (name, company, category, description, features, pricing, website_url, affiliate_url, logo_url, status) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)",
      args: [name, company, category, description, JSON.stringify(features || []), pricing, website_url, affiliate_url, logo_url, status || 'active']
    });
    res.json({ success: true });
  } catch (error) {
    console.error('Failed to add tool:', error);
    res.status(500).json({ error: 'Internal Server Error' });
  }
});

app.put('/api/admin/tools/:id', async (req, res) => {
  const id = parseInt(req.params.id, 10);
  const { name, company, category, description, features, pricing, website_url, affiliate_url, logo_url, status } = req.body;
  try {
    await client.execute({
      sql: "UPDATE tools SET name = ?, company = ?, category = ?, description = ?, features = ?, pricing = ?, website_url = ?, affiliate_url = ?, logo_url = ?, status = ?, updated_at = CURRENT_TIMESTAMP WHERE id = ?",
      args: [name, company, category, description, typeof features === 'string' ? features : JSON.stringify(features || []), pricing, website_url, affiliate_url, logo_url, status, id]
    });
    res.json({ success: true });
  } catch (error) {
    console.error('Failed to update tool:', error);
    res.status(500).json({ error: 'Internal Server Error' });
  }
});

app.delete('/api/admin/tools/:id', async (req, res) => {
  const id = parseInt(req.params.id, 10);
  try {
    await client.execute({
      sql: "DELETE FROM tools WHERE id = ?",
      args: [id]
    });
    res.json({ success: true });
  } catch (error) {
    console.error('Failed to delete tool:', error);
    res.status(500).json({ error: 'Internal Server Error' });
  }
});

app.get('/api/admin/spotlight', async (req, res) => {
  try {
    const result = await client.execute("SELECT * FROM spotlight_requests ORDER BY created_at DESC");
    res.json(result.rows);
  } catch (error) {
    console.error('Failed to fetch spotlight requests:', error);
    res.status(500).json({ error: 'Internal Server Error' });
  }
});

// Blog API Routes
app.get('/api/blog', (req, res) => {
  const contentDir = '/home/team/shared/content/marketing';
  try {
    if (!fs.existsSync(contentDir)) {
      return res.json([]);
    }
    const files = fs.readdirSync(contentDir);
    const articles = files
      .filter(file => file.endsWith('.md'))
      .map(file => {
        const filePath = path.join(contentDir, file);
        const content = fs.readFileSync(filePath, 'utf8');
        const lines = content.split('\n');
        const title = lines[0].replace(/^#\s+/, '').trim();
        const slug = file.replace('.md', '');
        // Extract first paragraph for summary
        const summaryLine = lines.find(line => line.trim() && !line.startsWith('#') && !line.startsWith('!'));
        const summary = summaryLine ? summaryLine.slice(0, 150) + '...' : '';
        
        return {
          slug,
          title,
          summary,
          date: fs.statSync(filePath).mtime
        };
      })
      .sort((a, b) => b.date - a.date);
    res.json(articles);
  } catch (error) {
    console.error('Failed to fetch blog posts:', error);
    res.status(500).json({ error: 'Internal Server Error' });
  }
});

app.get('/api/blog/:slug', (req, res) => {
  const { slug } = req.params;
  const filePath = path.join('/home/team/shared/content/marketing', `${slug}.md`);
  try {
    if (!fs.existsSync(filePath)) {
      return res.status(404).json({ error: 'Post not found' });
    }
    const content = fs.readFileSync(filePath, 'utf8');
    const lines = content.split('\n');
    const title = lines[0].replace(/^#\s+/, '').trim();
    
    res.json({
      title,
      content,
      date: fs.statSync(filePath).mtime
    });
  } catch (error) {
    console.error('Failed to fetch blog post:', error);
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
