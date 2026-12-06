import { allEntries, LEGACY_TRAINING } from '../lib/content';
import { hasTwin } from '../lib/i18n';

export async function GET() {
  const site = 'https://automation-remarks.com';
  const root = ['/', '/blog/', '/trainings/', ...(await allEntries()).filter((e) => e.type !== 'trainings' && e.type !== 'about' && !LEGACY_TRAINING.has(e.slug)).map((e) => `/${e.slug}/`)];
  // English twins of the root pages that have one (home, trainings, podcast, blog list).
  const urls = [...root, ...root.filter(hasTwin).map((u) => `/en${u}`)];
  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${urls.map((u) => `<url><loc>${site}${u}</loc></url>`).join('')}</urlset>`;
  return new Response(xml, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
}
