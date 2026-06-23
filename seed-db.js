import fs from 'fs';
import path from 'path';
import { execFileSync } from 'child_process';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Paths to files
const trackerPath = '/home/team/shared/tools/tracker.json';
const completedDir = '/home/team/shared/content/completed';
const affiliatePath = '/home/team/shared/tools/affiliate_programs.json';

// SQLite string escaper
function escapeSqlString(val) {
  if (val === null || val === undefined) return 'NULL';
  const str = String(val);
  return `'${str.replace(/'/g, "''")}'`;
}

async function seed() {
  try {
    console.log("Starting DB clear and updated seeding process...");

    // 1. Clear existing tools
    console.log("Clearing existing tools...");
    execFileSync('team-db', ['DELETE FROM tools'], { stdio: 'inherit' });

    // 2. Load affiliate programs map
    const affiliateMap = new Map();
    if (fs.existsSync(affiliatePath)) {
      const affiliateData = JSON.parse(fs.readFileSync(affiliatePath, 'utf-8'));
      for (const prog of affiliateData) {
        if (prog && prog.tool_name) {
          const normalized = prog.tool_name.toLowerCase().replace(/[^a-z0-9]/g, '');
          affiliateMap.set(normalized, prog.affiliate_network_or_program_url);
        }
      }
      console.log(`Loaded ${affiliateMap.size} affiliate programs.`);
    }

    // 3. Load Sam's completed polished files map
    const completedMap = new Map();
    if (fs.existsSync(completedDir)) {
      const completedFiles = fs.readdirSync(completedDir).filter(f => f.endsWith('.json'));
      for (const file of completedFiles) {
        const data = JSON.parse(fs.readFileSync(path.join(completedDir, file), 'utf-8'));
        if (data && data.name) {
          const normalized = data.name.toLowerCase().replace(/[^a-z0-9]/g, '');
          completedMap.set(normalized, data);
        }
      }
      console.log(`Loaded ${completedMap.size} polished content files.`);
    }

    // 4. Load tracker.json tools
    let allTools = [];
    if (fs.existsSync(trackerPath)) {
      const trackerData = JSON.parse(fs.readFileSync(trackerPath, 'utf-8'));
      for (const category of Object.keys(trackerData)) {
        if (Array.isArray(trackerData[category])) {
          for (const tool of trackerData[category]) {
            allTools.push(tool);
          }
        }
      }
      console.log(`Loaded ${allTools.length} tools from tracker.json.`);
    } else {
      console.error("tracker.json not found!");
      return;
    }

    let totalSeeded = 0;
    let polishedMatched = 0;

    // 5. Seed tools
    for (const tool of allTools) {
      const normName = tool.name.toLowerCase().replace(/[^a-z0-9]/g, '');
      const polished = completedMap.get(normName);
      const affiliateUrl = affiliateMap.get(normName) || null;

      // Extract fields prioritizing polished content
      const name = polished ? polished.name : tool.name;
      const company = polished ? polished.company : tool.company;
      const category = polished ? polished.category : tool.category;
      const description = polished ? polished.description : (tool.description || tool.description_brief);
      const pricing = polished ? polished.pricing : (tool.pricing_model || 'Subscription');
      const website_url = polished ? polished.website_url : (tool.website || tool.source_url);
      
      // Features should be parsed from array or string depending on source
      let featuresJson = '[]';
      if (polished) {
        if (typeof polished.features === 'string') {
          featuresJson = polished.features;
        } else if (Array.isArray(polished.features)) {
          featuresJson = JSON.stringify(polished.features);
        }
      } else {
        featuresJson = JSON.stringify(tool.key_features || []);
      }

      // Logo url from tracker (preferred) or website fallback
      let logo_url = tool.logo_url || null;
      if (!logo_url && website_url) {
        try {
          const parsedUrl = new URL(website_url);
          let domain = parsedUrl.hostname;
          if (domain.startsWith('www.')) {
            domain = domain.substring(4);
          }
          logo_url = `https://logo.clearbit.com/${domain}`;
        } catch (e) {
          // ignore
        }
      }

      // New SEO fields
      const seo_title = polished ? polished.seo_title : null;
      const meta_description = polished ? polished.meta_description : null;
      const pros = polished && Array.isArray(polished.pros) ? JSON.stringify(polished.pros) : null;
      const cons = polished && Array.isArray(polished.cons) ? JSON.stringify(polished.cons) : null;
      const category_tags = polished && Array.isArray(polished.category_tags) ? JSON.stringify(polished.category_tags) : null;
      const comparison_cta = polished ? polished.comparison_cta : null;

      if (polished) {
        polishedMatched++;
      }

      const sql = `
        INSERT INTO tools (
          name, company, category, description, features, pricing, website_url, affiliate_url, logo_url, status,
          seo_title, meta_description, pros, cons, category_tags, comparison_cta
        ) VALUES (
          ${escapeSqlString(name)},
          ${escapeSqlString(company)},
          ${escapeSqlString(category)},
          ${escapeSqlString(description)},
          ${escapeSqlString(featuresJson)},
          ${escapeSqlString(pricing)},
          ${escapeSqlString(website_url)},
          ${escapeSqlString(affiliateUrl)},
          ${escapeSqlString(logo_url)},
          'active',
          ${escapeSqlString(seo_title)},
          ${escapeSqlString(meta_description)},
          ${escapeSqlString(pros)},
          ${escapeSqlString(cons)},
          ${escapeSqlString(category_tags)},
          ${escapeSqlString(comparison_cta)}
        )
      `;

      console.log(`Inserting tool: ${name} (${category}) [Polished: ${!!polished}, Affiliate: ${!!affiliateUrl}]`);
      execFileSync('team-db', [sql]);
      totalSeeded++;
    }

    console.log(`Seeding completed successfully!`);
    console.log(`Total seeded: ${totalSeeded}`);
    console.log(`Matched with polished files: ${polishedMatched}`);

    // Verify seeding by selecting count
    const countResult = execFileSync('team-db', ['SELECT COUNT(*) as count FROM tools']).toString();
    console.log("Verification count from DB:", countResult);

  } catch (err) {
    console.error("Seeding failed with error:", err);
  }
}

seed();
