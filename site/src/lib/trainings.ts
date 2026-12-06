// The course catalogue: tracks, short course names in both languages, languages and what is new.
// Used by the trainings list, each training page and the home page.
import type { UI } from './i18n';

type Text = { uk: string; en: string };
export const groups: { id: string; name: Text; note: Text; slugs: string[] }[] = [
  { id: 'ui', name: { uk: 'UI-автоматизація', en: 'UI automation' }, note: { uk: 'Браузерні тести, стабільні в CI.', en: 'Browser tests that stay stable in CI.' },
    slugs: ['playwright-js', 'playwright-java', 'ui-java', 'ui-python', 'screenshot-testing'] },
  { id: 'api', name: { uk: 'API і бекенд', en: 'API & backend' }, note: { uk: 'REST, GraphQL, Kafka і контракти між сервісами.', en: 'REST, GraphQL, Kafka and contracts between services.' },
    slugs: ['api-java', 'api-python', 'backend-java', 'contract-testing', 'graphql-java', 'graphql-python'] },
  { id: 'ai', name: { uk: 'AI-агенти', en: 'AI agents' }, note: { uk: 'Тестування, коли код пишуть агенти.', en: 'Testing when agents write the code.' },
    slugs: ['software-factory'] },
  { id: 'ci', name: { uk: 'CI і дані', en: 'CI & data' }, note: { uk: 'Пайплайни, звіти й бази даних для тестувальників.', en: 'Pipelines, reports and databases for testers.' },
    slugs: ['jenkins', 'gitlab', 'python-sql', 'java-sql', 'test-cases-as-code'] },
];

const NAMES: Record<string, Text> = {
  'playwright-js': { uk: 'Playwright на JS/TS', en: 'Playwright with JS/TS' },
  'playwright-java': { uk: 'Playwright на Java', en: 'Playwright with Java' },
  'ui-java': { uk: 'UI-автоматизація на Java (Selenide)', en: 'UI automation with Java (Selenide)' },
  'ui-python': { uk: 'UI-автоматизація на Python', en: 'UI automation with Python' },
  'screenshot-testing': { uk: 'Скріншот-тестування з Playwright', en: 'Screenshot testing with Playwright' },
  'api-java': { uk: 'Тестування REST API на Java', en: 'REST API testing with Java' },
  'api-python': { uk: 'Тестування REST API на Python', en: 'REST API testing with Python' },
  'backend-java': { uk: 'Тестування бекенду на Java', en: 'Backend testing with Java' },
  'contract-testing': { uk: 'Контрактне тестування', en: 'Contract testing' },
  'graphql-java': { uk: 'Тестування GraphQL API на Java', en: 'GraphQL API testing with Java' },
  'graphql-python': { uk: 'Тестування GraphQL API на Python', en: 'GraphQL API testing with Python' },
  'jenkins': { uk: 'Jenkins CI для тестувальників', en: 'Jenkins CI for testers' },
  'gitlab': { uk: 'GitLab CI vs Travis CI vs GitHub Actions', en: 'GitLab CI vs Travis CI vs GitHub Actions' },
  'python-sql': { uk: 'Бази даних: Python + SQL', en: 'Databases: Python + SQL' },
  'java-sql': { uk: 'Бази даних: Java + SQL', en: 'Databases: Java + SQL' },
  'test-cases-as-code': { uk: 'Тест-кейси як код', en: 'Test cases as code' },
  'software-factory': { uk: 'Software factory для QA', en: 'Software factory for QA' },
};
/** The short course name for lists, or undefined for a course outside the catalogue. */
export const courseName = (slug: string, ui: UI) => NAMES[slug]?.[ui];

// The language a course is written in, for the filter; courses without one show under every filter.
export const LANGS = [{ id: 'java', name: 'Java' }, { id: 'python', name: 'Python' }, { id: 'js', name: 'JS / TS' }] as const;
export const lang: Record<string, string> = {
  'playwright-js': 'js', 'screenshot-testing': 'js',
  'playwright-java': 'java', 'ui-java': 'java', 'api-java': 'java', 'backend-java': 'java', 'contract-testing': 'java', 'graphql-java': 'java', 'java-sql': 'java', 'test-cases-as-code': 'java', 'gitlab': 'java',
  'ui-python': 'python', 'api-python': 'python', 'graphql-python': 'python', 'python-sql': 'python',
};
export const NEW = ['software-factory', 'screenshot-testing'];

// Read from a page's text in either language: the duration line and the hours in it.
export const DURATION = /(?:Duration|Тривалість):\s*([^<*]+)/;
export const hoursOf = (html: string) => (html.match(/(?:Duration|Тривалість):\s*([\d.]+)\s*(?:hours?|годин)/i) ?? [])[1];
