// Shared bits of the podcast pages.
export const YT_CHANNEL = 'https://www.youtube.com/@automation_remarks';
export const TG = 'https://t.me/automation_remarks_ua';
export const SUPPORT = 'https://base.monobank.ua/7b1uwbtrQRvaeC#subscriptions';

export const videoId = (html: string) => (html.match(/youtube\.com\/embed\/([\w-]{11})/) ?? [])[1];
export const thumb = (id?: string) => (id ? `https://i.ytimg.com/vi/${id}/maxresdefault.jpg` : '/img/me.jpg');

// "EP.01 — Title" → kicker "EP.01", title "Title"; anything else is a bonus item such as the teaser.
export function splitTitle(t: string, ui: 'uk' | 'en' = 'en') {
  const m = t.match(/^(EP\.?\s*\d+)\s*[—–-]\s*(.+)$/i);
  if (m) return { kicker: m[1].replace(/\s+/g, ''), title: m[2] };
  return { kicker: /тізер|teaser/i.test(t) ? (ui === 'uk' ? 'Тізер' : 'Teaser') : (ui === 'uk' ? 'Бонус' : 'Bonus'), title: t.replace(/\s*\|\s*Тізер$/i, '') };
}

export const podT = {
  uk: {
    label: 'Подкаст · українською', lead: (n: number) => `Розмови про тестування, інженерну культуру й кар’єру в QA. Вже ${n} ${n === 1 ? 'випуск' : n < 5 ? 'випуски' : 'випусків'}.`,
    watch: 'Дивитися на YouTube', suggest: 'Запропонувати тему', support: 'Підтримати подкаст', latest: 'Новий',
    all: 'Усі випуски', ctaH: 'Є тема чи хочете бути гостем?', ctaP: 'Пишіть у Telegram-канал подкасту. Нові випуски спершу виходять на YouTube.', ctaBtn: 'Написати в Telegram',
    links: 'Посилання на випуск', subscribe: 'Підписатися на канал', guest: 'Запропонувати тему чи стати гостем', more: 'Інші випуски', back: '← Майже без багів',
  },
  en: {
    label: 'Podcast · in Ukrainian', lead: (n: number) => `Conversations about testing, engineering culture and careers in QA. ${n} ${n === 1 ? 'episode' : 'episodes'} so far.`,
    watch: 'Watch on YouTube', suggest: 'Suggest a topic', support: 'Support the podcast', latest: 'Latest',
    all: 'All episodes', ctaH: 'Have a topic, or want to be a guest?', ctaP: 'Write in the podcast’s Telegram channel. New episodes appear on YouTube first.', ctaBtn: 'Write on Telegram',
    links: 'Episode links', subscribe: 'Subscribe to the channel', guest: 'Suggest a topic or be a guest', more: 'More episodes', back: '← Майже без багів',
  },
} as const;
