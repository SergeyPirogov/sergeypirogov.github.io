import { allEntries, LEGACY_TRAINING } from '../lib/content';

export async function GET() {
  const site = 'https://automation-remarks.com';
  const urls = ['/', '/blog/', '/trainings/', ...(await allEntries()).filter((e) => e.type !== 'trainings' && e.type !== 'about' && !LEGACY_TRAINING.has(e.slug)).map((e) => `/${e.slug}/`)];
  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${urls.map((u) => `<url><loc>${site}${u}</loc></url>`).join('')}</urlset>`;
  return new Response(xml, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
}
