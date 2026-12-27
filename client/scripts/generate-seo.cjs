/**
 * Generates public/sitemap.xml and public/robots.txt from the canonical route list.
 * Run with `npm run seo:generate`, optionally setting VITE_SITE_URL for production.
 */
const fs = require('node:fs');
const path = require('node:path');

const root = path.resolve(__dirname, '..');
const { routes } = JSON.parse(
  fs.readFileSync(path.join(root, 'src/data/seo-routes.json'), 'utf8'),
);

function readEnvFile() {
  const envPath = path.join(root, '.env');
  if (!fs.existsSync(envPath)) return {};
  const output = {};
  for (const line of fs.readFileSync(envPath, 'utf8').split(/\r?\n/)) {
    const match = line.match(/^\s*([A-Z0-9_]+)\s*=\s*(.*)\s*$/);
    if (match) output[match[1]] = match[2].replace(/^["']|["']$/g, '');
  }
  return output;
}

const env = { ...readEnvFile(), ...process.env };
const siteUrl = (env.VITE_SITE_URL || 'http://localhost:5173').replace(/\/+$/, '');
const lastmod = new Date().toISOString().slice(0, 10);

const escapeXml = (value) =>
  String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');

const seen = new Set();
const uniqueRoutes = routes.filter((route) => {
  if (seen.has(route.path)) return false;
  seen.add(route.path);
  return true;
});

const sitemap = [
  '<?xml version="1.0" encoding="UTF-8"?>',
  '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
  ...uniqueRoutes.map(
    (route) =>
      '  <url>\n' +
      `    <loc>${escapeXml(siteUrl + route.path)}</loc>\n` +
      `    <lastmod>${lastmod}</lastmod>\n` +
      `    <changefreq>${escapeXml(route.changefreq)}</changefreq>\n` +
      `    <priority>${Number(route.priority).toFixed(1)}</priority>\n` +
      '  </url>',
  ),
  '</urlset>',
  '',
].join('\n');

const robots = [
  'User-agent: *',
  'Allow: /',
  '',
  '# Explicitly allow AI search/surfacing bots (search appearance).',
  'User-agent: OAI-SearchBot',
  'Allow: /',
  '',
  'User-agent: PerplexityBot',
  'Allow: /',
  '',
  '# Private application routes and API endpoints',
  'Disallow: /api/',
  'Disallow: /admin',
  'Disallow: /login',
  'Disallow: /register',
  'Disallow: /account',
  'Disallow: /bookings',
  'Disallow: /service/*/book',
  'Disallow: /landing',
  '',
  `Sitemap: ${siteUrl}/sitemap.xml`,
  '',
].join('\n');

fs.mkdirSync(path.join(root, 'public'), { recursive: true });
fs.writeFileSync(path.join(root, 'public/sitemap.xml'), sitemap, 'utf8');
fs.writeFileSync(path.join(root, 'public/robots.txt'), robots, 'utf8');

console.log(`Generated sitemap.xml (${uniqueRoutes.length} URLs) and robots.txt for ${siteUrl}`);
