const { execSync } = require('child_process');

const runSql = (sql) => {
  const command = `team-db "${sql.replace(/"/g, '\\"')}"`;
  console.log(`Running: ${command}`);
  try {
    const res = execSync(command).toString();
    console.log(`Response: ${res}`);
    return JSON.parse(res);
  } catch (err) {
    console.error(`Error running SQL: ${sql}`, err);
    throw err;
  }
};

// 1. Update InVideo AI
runSql("UPDATE tools SET affiliate_url = 'https://invideo.sjv.io/k4Wvz0' WHERE name LIKE '%InVideo%'");

// 2. Insert new ClickBank Courses
const courses = [
  {
    name: "AI in 30 Program",
    company: "ClickBank Marketplace",
    category: "Courses",
    description: "A fast-paced digital course designed to help entrepreneurs, creators, and professionals master artificial intelligence tools and prompt engineering in under 30 days to maximize their daily business productivity.",
    features: JSON.stringify(["30-Day Step-by-Step Training", "Prompt Engineering Mastery", "AI Workflow Automation", "Case Studies & Live Demos", "Lifetime Access & Updates"]),
    pricing: "Paid",
    website_url: "https://81ce6ar8olqwtg8225lfbxy7cg.hop.clickbank.net",
    affiliate_url: "https://81ce6ar8olqwtg8225lfbxy7cg.hop.clickbank.net",
    logo_url: "https://logo.clearbit.com/clickbank.com",
    status: "active"
  },
  {
    name: "The AI Blueprint",
    company: "ClickBank Marketplace",
    category: "Courses",
    description: "An intensive comprehensive system and blueprint for building and scaling high-ticket digital agencies, consulting practices, and service businesses using modern AI automation and workflow integrations.",
    features: JSON.stringify(["AI Agency Framework", "High-Ticket Client Acquisition", "Automation Tech Stack", "Done-For-You Templates", "Private Community & Support"]),
    pricing: "Paid",
    website_url: "https://5dd8amtmzp04xic3hgnfqmlm5x.hop.clickbank.net",
    affiliate_url: "https://5dd8amtmzp04xic3hgnfqmlm5x.hop.clickbank.net",
    logo_url: "https://logo.clearbit.com/clickbank.com",
    status: "active"
  },
  {
    name: "365 Elite Prompts",
    company: "ClickBank Marketplace",
    category: "Courses",
    description: "An elite collection of high-performance, thoroughly tested AI prompts tailored for top generative models (ChatGPT, Claude, Midjourney) to automate content, marketing, and software workflows.",
    features: JSON.stringify(["365+ Custom Prompts", "Multi-Model Support", "Marketing Swipe Files", "Coding & Scripting Prompts", "Interactive Prompt Hub"]),
    pricing: "Paid",
    website_url: "https://9796fknbrw314b3winl2vycy7t.hop.clickbank.net",
    affiliate_url: "https://9796fknbrw314b3winl2vycy7t.hop.clickbank.net",
    logo_url: "https://logo.clearbit.com/clickbank.com",
    status: "active"
  }
];

// 3. New AppSumo Deals (Category: AppSumo Deals)
const appsumoDeals = [
  { name: "Hedy AI", url: "https://appsumo.8odi.net/Jk2o9e", logo: "hedy.com" },
  { name: "BeFreed", url: "https://appsumo.com/s/12rpej0/", logo: "befreed.com" },
  { name: "Selldone", url: "https://appsumo.com/s/187btny/", logo: "selldone.com" },
  { name: "Pixefy", url: "https://appsumo.8odi.net/c/2316247/3843037/7443", logo: "pixefy.com" },
  { name: "Albato", url: "https://appsumo.8odi.net/c/2316247/1418649/7443", logo: "albato.com" },
  { name: "Robinize", url: "https://appsumo.8odi.net/c/2316247/1418645/7443", logo: "robinize.com" },
  { name: "Lebesgue", url: "https://appsumo.8odi.net/c/2316247/1418642/7443", logo: "lebesgue.com" },
  { name: "Eventin", url: "https://appsumo.8odi.net/c/2316247/1418643/7443", logo: "themewinter.com" },
  { name: "SERPWizz", url: "https://appsumo.8odi.net/c/2316247/1418640/7443", logo: "serpwizz.com" },
  { name: "Nova A.I.", url: "https://appsumo.8odi.net/c/2316247/1408174/7443", logo: "wearenova.ai" },
  { name: "ACE Meetings", url: "https://appsumo.8odi.net/c/2316247/1408220/7443", logo: "acemeetings.com" },
  { name: "Spoken (Rumble Studio)", url: "https://appsumo.8odi.net/c/2316247/1412349/7443", logo: "rumble.studio" },
  { name: "vidBoard", url: "https://appsumo.8odi.net/c/2316247/3843028/7443", logo: "vidboard.ai" },
  { name: "2PR", url: "https://appsumo.8odi.net/c/2316247/3832096/7443", logo: "2pr.co" },
  { name: "Charla", url: "https://appsumo.8odi.net/c/2316247/3832088/7443", logo: "charla.io" },
  { name: "MagicFit", url: "https://appsumo.8odi.net/c/2316247/3832092/7443", logo: "magicfit.ai" },
  { name: "KeywordSearch", url: "https://appsumo.8odi.net/c/2316247/1418638/7443", logo: "keywordsearch.com" },
  { name: "Trustbucket", url: "https://appsumo.8odi.net/c/2316247/1418639/7443", logo: "trustbucket.com" },
  { name: "SelfCAD", url: "https://appsumo.8odi.net/c/2316247/1418636/7443", logo: "selfcad.com" },
  { name: "Mieux.ai", url: "https://appsumo.8odi.net/c/2316247/1418634/7443", logo: "mieux.ai" },
  { name: "JustReview", url: "https://appsumo.8odi.net/c/2316247/1418633/7443", logo: "justreview.co" }
];

// 4. New Media Tools & Services
const mediaToolsAndServices = [
  { name: "CapCut Desktop", category: "Media Tools", company: "Bytedance", url: "https://capcutaffiliateprogram.pxf.io/c/2316247/3041199/22474", logo: "capcut.com", desc: "Top-tier desktop video editing software with built-in AI-powered tools, captions, and smart effects.", features: ["AI Smart Captioning", "Background Removal", "Desktop Performance", "Filters & Effects", "Direct Social Export"] },
  { name: "CapCut Pro", category: "Media Tools", company: "Bytedance", url: "https://capcutaffiliateprogram.pxf.io/c/2316247/1876067/22474", logo: "capcut.com", desc: "Premium tier of CapCut with advanced AI features, multi-member collaboration, cloud storage, and exclusive templates.", features: ["Premium AI Features", "Advanced Motion Tracking", "Cloud Space & Collaboration", "Full Asset Library Access", "HD Video Stabilization"] },
  { name: "Hostinger WooCommerce", category: "Hosting", company: "Hostinger", url: "https://hostinger.sjv.io/c/2316247/2030260/12282", logo: "hostinger.com", desc: "Ultra-fast optimized managed WooCommerce hosting with auto-scaling, free CDN, and advanced AI store-setup helper.", features: ["WooCommerce Optimized Engine", "AI E-commerce Store Builder", "1-Click Setup & Migration", "Free SSL, Email & CDN", "Daily Automated Backups"] },
  { name: "Hostinger Horizons", category: "Hosting", company: "Hostinger", url: "https://hostinger.sjv.io/c/2316247/2821203/12282", logo: "hostinger.com", desc: "Enterprise cloud hosting platform optimized for ultra-high traffic scaling, dedicated IP addresses, and advanced security configurations.", features: ["Dedicated Server Resources", "Custom Domain & Free SSL", "Global Data Centers", "Proactive AI Malware Scan", "24/7 Premium Support"] },
  { name: "Name Cheap", category: "Marketplace", company: "Namecheap Inc.", url: "https://namecheap.pxf.io/bkVKQk", logo: "namecheap.com", desc: "Industry-standard, cost-effective domain registrar and digital services marketplace featuring advanced DNS management and privacy protection.", features: ["Domain Registration & Transfer", "Free Lifetime WHOIS Privacy", "Premium Custom DNS Servers", "Secure Shared & VPS Hosting", "Professional Business Email"] },
  { name: "Envato Market", category: "Marketplace", company: "Envato", url: "https://1.envato.market/oNOvBm", logo: "envato.com", desc: "The world's leading creative marketplace for premium website themes, code modules, graphic assets, video effects, and high-fidelity templates.", features: ["Premium Website Themes", "Plugins & Code Modules", "Video & Audio Templates", "Stock Graphics & Icons", "Commercial Use Licenses"] },
  { name: "Spocket", category: "Dropshipping", company: "Spocket", url: "https://spocket.pxf.io/c/2316247/2141008/18571", logo: "spocket.co", desc: "Leading dropshipping marketplace connecting WooCommerce and Shopify stores directly with verified high-quality US and European suppliers.", features: ["US/EU Suppliers Database", "1-Click Product Importing", "Real-Time Inventory Sync", "Automated Order Fulfillment", "Custom Branded Invoicing"] }
];

// Helper to sanitize text for SQL values
const clean = (str) => {
  if (!str) return 'NULL';
  return `'${str.replace(/'/g, "''")}'`;
};

// Process insertions
courses.forEach(c => {
  const sql = `INSERT INTO tools (name, company, category, description, features, pricing, website_url, affiliate_url, logo_url, status) VALUES (${clean(c.name)}, ${clean(c.company)}, ${clean(c.category)}, ${clean(c.description)}, ${clean(c.features)}, ${clean(c.pricing)}, ${clean(c.website_url)}, ${clean(c.affiliate_url)}, ${clean(c.logo_url)}, ${clean(c.status)})`;
  runSql(sql);
});

appsumoDeals.forEach(d => {
  const desc = `Lifetime deal access to ${d.name} via AppSumo. Automate workflows, scale production, and save with exclusive lifetime software pricing.`;
  const features = JSON.stringify(["AppSumo Lifetime Deal", "Exclusive Software Offer", "Automated Workflows", "Scale Production", "Direct Support & Updates"]);
  const sql = `INSERT INTO tools (name, company, category, description, features, pricing, website_url, affiliate_url, logo_url, status) VALUES (${clean(d.name)}, 'AppSumo Partner', 'AppSumo Deals', ${clean(desc)}, ${clean(features)}, 'Lifetime Deal', ${clean(d.url)}, ${clean(d.url)}, 'https://logo.clearbit.com/${d.logo}', 'active')`;
  runSql(sql);
});

mediaToolsAndServices.forEach(m => {
  const features = JSON.stringify(m.features);
  const sql = `INSERT INTO tools (name, company, category, description, features, pricing, website_url, affiliate_url, logo_url, status) VALUES (${clean(m.name)}, ${clean(m.company)}, ${clean(m.category)}, ${clean(m.desc)}, ${clean(features)}, 'Paid', ${clean(m.url)}, ${clean(m.url)}, 'https://logo.clearbit.com/${m.logo}', 'active')`;
  runSql(sql);
});

console.log("Seeding completed successfully!");
