// Two languages: Ukrainian at the root URLs, English under /en/.
// Only pages with an English twin move: home, trainings, podcast, blog list, thanks. Posts, episodes' text and tags
// are written once and live at the root; their chrome is Ukrainian.
export type UI = 'uk' | 'en';

const TWINS = [/^\/$/, /^\/trainings\//, /^\/podcast\//, /^\/blog\/$/, /^\/thanks\/$/];

/** Whether a root path has an English twin under /en/. */
export function hasTwin(path: string) {
  return TWINS.some((r) => r.test(path.replace(/[?#].*$/, '')));
}

/** A link in the reader's language: /trainings/ → /en/trainings/ for English, unchanged when there is no twin. */
export function href(ui: UI, path: string) {
  if (ui === 'uk' || !path.startsWith('/')) return path;
  const [p, rest = ''] = path.split(/(?=[?#])/);
  return hasTwin(p) ? `/en${p}${rest}` : path;
}

/** The same page in the other language, or null. */
export function twin(path: string): { ui: UI; path: string } | null {
  if (path === '/en' || path.startsWith('/en/')) return { ui: 'uk', path: path.slice(3) || '/' };
  return hasTwin(path) ? { ui: 'en', path: `/en${path}` } : null;
}

export const t = {
  uk: {
    nav: { experience: 'Досвід', trainings: 'Тренінги', blog: 'Блог', podcast: 'Подкаст', contact: 'Зв’язатися', menu: 'Меню', main: 'Головне' },
    name: 'Сергій Пирогов',
    footer: '© 2014–2026 Сергій Пирогов · automation-remarks.com',
    langName: 'Українська',
    description: 'Сергій Пирогов, QA Lead і інженер з автоматизації тестування. Тренінги з автоматизації UI, API та CI.',
  },
  en: {
    nav: { experience: 'Experience', trainings: 'Trainings', blog: 'Blog', podcast: 'Podcast', contact: 'Get in touch', menu: 'Menu', main: 'Main' },
    name: 'Serhii Pirohov',
    footer: '© 2014–2026 Serhii Pirohov · automation-remarks.com',
    langName: 'English',
    description: 'Serhii Pirohov, QA Lead and test automation engineer. Trainings in UI, API and CI test automation.',
  },
} as const;

/** "1 post", "3 пости", "5 постів": the noun form for a count. */
export function plural(ui: UI, n: number, forms: { uk: [string, string, string]; en: [string, string] }) {
  if (ui === 'en') return forms.en[n === 1 ? 0 : 1];
  const m10 = n % 10, m100 = n % 100;
  return forms.uk[m10 === 1 && m100 !== 11 ? 0 : m10 >= 2 && m10 <= 4 && (m100 < 12 || m100 > 14) ? 1 : 2];
}
export const POSTS = { uk: ['пост', 'пости', 'постів'] as [string, string, string], en: ['post', 'posts'] as [string, string] };

export const blogT = {
  uk: {
    title: 'Блог · Сергій Пирогов', desc: 'Пости про автоматизацію тестування з 2014 року: Selenium, Java, Python, CI, кар’єра в QA.',
    h1: 'Блог', lead: (n: number) => `${n} постів про автоматизацію тестування з 2014 року, українською та російською. Selenium, Java, Python, CI і кар’єра в QA.`,
    nowStrong: 'Блог — це архів 2014–2023 років.', nowText: 'Нові нотатки виходять у Telegram-каналі, довші розмови — у подкасті.', channel: 'Telegram-канал', podcast: 'Подкаст',
    search: 'Пошук постів', placeholder: (n: number) => `Пошук серед ${n} постів: Selenide, Allure, Jenkins…`, allPosts: '← Усі пости', moreTags: (n: number) => `+${n} тегів`,
    empty: ['Нічого не знайдено. Спробуйте інше слово або запитайте в ', '.'], back: '← Блог', tagTitle: (t: string) => `#${t} · Блог · Сергій Пирогов`,
    lang: { uk: 'UA', ru: 'RU', en: 'EN' },
  },
  en: {
    title: 'Blog · Serhii Pirohov', desc: 'Posts on test automation since 2014: Selenium, Java, Python, CI, QA careers.',
    h1: 'Blog', lead: (n: number) => `${n} posts on test automation since 2014, written in Ukrainian and Russian. Selenium, Java, Python, CI and QA careers.`,
    nowStrong: 'The blog is an archive of 2014–2023.', nowText: 'New notes go to the Telegram channel, longer conversations to the podcast.', channel: 'Telegram channel', podcast: 'Podcast',
    search: 'Search posts', placeholder: (n: number) => `Search ${n} posts: Selenide, Allure, Jenkins…`, allPosts: '← All posts', moreTags: (n: number) => `+${n} tags`,
    empty: ['Nothing found. Try another word, or ask on ', '.'], back: '← Blog', tagTitle: (t: string) => `#${t} · Blog · Serhii Pirohov`,
    lang: { uk: 'UA', ru: 'RU', en: 'EN' },
  },
} as const;
