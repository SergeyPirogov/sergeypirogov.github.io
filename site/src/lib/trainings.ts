// The course catalogue: tracks, English names, languages and what is new. Used by /trainings/ and each training page.
export const groups: { id: string; name: string; note: string; slugs: string[] }[] = [
  { id: 'ui', name: 'UI automation', note: 'Browser tests that stay stable in CI.', slugs: ['playwright-js', 'playwright-java', 'ui-java', 'ui-python', 'screenshot-testing'] },
  { id: 'api', name: 'API & backend', note: 'REST, GraphQL, Kafka and contracts between services.', slugs: ['api-java', 'api-python', 'backend-java', 'contract-testing', 'graphql-java', 'graphql-python'] },
  { id: 'ai', name: 'AI agents', note: 'Testing when agents write the code.', slugs: ['software-factory'] },
  { id: 'ci', name: 'CI & data', note: 'Pipelines, reports and databases for testers.', slugs: ['jenkins', 'gitlab', 'python-sql', 'java-sql', 'test-cases-as-code'] },
];
export const names: Record<string, string> = {
  'playwright-js': 'Playwright with JS/TS', 'playwright-java': 'Playwright with Java', 'ui-java': 'UI automation with Java (Selenide)', 'ui-python': 'UI automation with Python', 'screenshot-testing': 'Screenshot testing with Playwright',
  'api-java': 'REST API testing with Java', 'api-python': 'REST API testing with Python', 'backend-java': 'Backend testing with Java', 'contract-testing': 'Contract testing',
  'graphql-java': 'GraphQL API testing with Java', 'graphql-python': 'GraphQL API testing with Python',
  'jenkins': 'Jenkins CI for testers', 'gitlab': 'GitLab CI vs Travis CI vs GitHub Actions', 'python-sql': 'Databases: Python + SQL', 'java-sql': 'Databases: Java + SQL', 'test-cases-as-code': 'Test cases as code', 'software-factory': 'Software factory for QA',
};
// The language a course is written in, for the filter; courses without one show under every filter.
export const LANGS = [{ id: 'java', name: 'Java' }, { id: 'python', name: 'Python' }, { id: 'js', name: 'JS / TS' }] as const;
export const lang: Record<string, string> = {
  'playwright-js': 'js', 'screenshot-testing': 'js',
  'playwright-java': 'java', 'ui-java': 'java', 'api-java': 'java', 'backend-java': 'java', 'contract-testing': 'java', 'graphql-java': 'java', 'java-sql': 'java', 'test-cases-as-code': 'java', 'gitlab': 'java',
  'ui-python': 'python', 'api-python': 'python', 'graphql-python': 'python', 'python-sql': 'python',
};
export const NEW = ['software-factory', 'screenshot-testing'];
