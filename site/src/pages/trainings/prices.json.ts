import { trainings } from '../../lib/content';

// /trainings/prices.json: the price list the payment proxy reads, so a price lives only in the training's .adoc.
// Key = the course id the Pay button sends (the page slug without "trainings/").
export async function GET() {
  const out: Record<string, { usd: number; perHour: boolean; active: boolean; title: string }> = {};
  for (const t of await trainings()) {
    const usd = parseFloat((t.price ?? '').replace(/[^\d.]/g, ''));
    if (!usd) continue;
    out[t.slug.replace('trainings/', '').replace(/\//g, '-')] = { usd, perHour: !!t.price?.includes('/h'), active: t.state === 'active', title: t.origTitle };
  }
  return new Response(JSON.stringify(out, null, 1), { headers: { 'Content-Type': 'application/json; charset=utf-8' } });
}
