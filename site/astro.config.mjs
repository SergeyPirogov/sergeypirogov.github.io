// @ts-check
import { defineConfig } from 'astro/config';

// `preserve` keeps the old JBake URLs: posts at /<path>/index.html, tags at /tags/<tag>.html, /archive.html.
export default defineConfig({
  site: 'https://automation-remarks.com',
  trailingSlash: 'ignore',
  build: { format: 'preserve' },
});
