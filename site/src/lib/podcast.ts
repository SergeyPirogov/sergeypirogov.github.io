// Shared bits of the podcast pages.
export const YT_CHANNEL = 'https://www.youtube.com/@automation_remarks';
export const TG = 'https://t.me/automation_remarks_ua';
export const SUPPORT = 'https://base.monobank.ua/7b1uwbtrQRvaeC#subscriptions';

export const videoId = (html: string) => (html.match(/youtube\.com\/embed\/([\w-]{11})/) ?? [])[1];
export const thumb = (id?: string) => (id ? `https://i.ytimg.com/vi/${id}/maxresdefault.jpg` : '/img/me.jpg');

// "EP.01 — Title" → kicker "EP.01", title "Title"; anything else is a bonus item such as the teaser.
export function splitTitle(t: string) {
  const m = t.match(/^(EP\.?\s*\d+)\s*[—–-]\s*(.+)$/i);
  if (m) return { kicker: m[1].replace(/\s+/g, ''), title: m[2] };
  return { kicker: /тізер|teaser/i.test(t) ? 'Teaser' : 'Bonus', title: t.replace(/\s*\|\s*Тізер$/i, '') };
}
