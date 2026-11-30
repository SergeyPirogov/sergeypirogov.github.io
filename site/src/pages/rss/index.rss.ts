import { posts } from '../../lib/content';

const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

export async function GET() {
  const site = 'https://automation-remarks.com';
  const items = (await posts()).slice(0, 30).map((p) => `
    <item>
      <title>${esc(p.title)}</title>
      <link>${site}/${p.slug}/</link>
      <guid>${site}/${p.slug}/</guid>
      ${p.date ? `<pubDate>${p.date.toUTCString()}</pubDate>` : ''}
      <description>${esc(p.html)}</description>
    </item>`).join('');
  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0"><channel>
  <title>Automation Remarks</title>
  <link>${site}/</link>
  <description>Serhii Pirohov on test automation</description>${items}
</channel></rss>`;
  return new Response(xml, { headers: { 'Content-Type': 'application/rss+xml; charset=utf-8' } });
}
