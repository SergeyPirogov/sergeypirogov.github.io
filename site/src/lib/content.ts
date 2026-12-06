// Reads site/content/**/*.adoc (the content carried over from the old JBake site) and renders it with Asciidoctor.
// Two header formats exist:
//   1. properties:  key=value lines, then a `~~~~~~` line, then the AsciiDoc body
//   2. AsciiDoc:    `= Title`, author, date, `:jbake-<key>: value` attributes, then the body
import fs from 'node:fs';
import path from 'node:path';
import { load as adocLoad } from '@asciidoctor/core';
const CONTENT_DIR = path.resolve(process.cwd(), 'content');

export type Entry = {
  slug: string;          // URL path without slashes at the ends, e.g. "2016/python-webdriver-manager"
  type: string;          // post | page | trainingPage | podcast | podcastEpisode | about | payment | trainings
  title: string;
  origTitle: string;     // `payment_title` (the original Ukrainian title) if set; sent to Portmone as before
  date?: Date;
  summary?: string;
  tags: string[];
  price?: string;
  state?: string;
  format?: string;       // training format shown in the key facts, e.g. "Online presentation"
  duration?: string;     // podcast episode length, e.g. "14:06"
  html: string;
  lang: 'uk' | 'ru' | 'en';
};

function walk(dir: string): string[] {
  return fs.readdirSync(dir, { withFileTypes: true }).flatMap((d) => {
    const p = path.join(dir, d.name);
    if (d.isDirectory()) return walk(p);
    return d.name.endsWith('.adoc') ? [p] : [];
  });
}

const RENDER_ATTRS = { imagesdir: '/images', showtitle: false, icons: 'font', 'source-highlighter': 'highlight.js' };

function render(body: string) {
  return adocLoad(body, { safe: 'unsafe', attributes: RENDER_ATTRS });
}

function detectLang(text: string): Entry['lang'] {
  if (/[ыэъё]/i.test(text)) return 'ru';
  if (/[а-яіїєґ]/i.test(text)) return 'uk';
  return 'en';
}

function decodeEntities(s: string) {
  return s
    .replace(/&#(\d+);/g, (_, n) => String.fromCodePoint(+n))
    .replace(/&#x([0-9a-f]+);/gi, (_, n) => String.fromCodePoint(parseInt(n, 16)))
    .replace(/&quot;/g, '"').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&apos;/g, "'").replace(/&amp;/g, '&');
}

function parseDate(v?: string) {
  if (!v) return undefined;
  const d = new Date(v.trim().slice(0, 10));
  return isNaN(+d) ? undefined : d;
}

function splitTags(v?: string) {
  return (v ?? '').split(',').map((t) => t.trim()).filter(Boolean);
}

async function load(file: string): Promise<Entry | null> {
  const raw = fs.readFileSync(file, 'utf8').replace(/^﻿/, '');
  const slug = path.relative(CONTENT_DIR, file).replace(/\.adoc$/, '').split(path.sep).join('/');
  const sep = raw.search(/^~{4,}\s*$/m);
  let meta: Record<string, string> = {};
  let body: string;

  if (sep !== -1 && /^\w[\w.-]*=/.test(raw)) {
    for (const line of raw.slice(0, sep).split('\n')) {
      const i = line.indexOf('=');
      if (i > 0) meta[line.slice(0, i).trim()] = line.slice(i + 1).trim();
    }
    body = raw.slice(sep).replace(/^~+\s*\n/, '');
    const doc = await render(body);
    meta.__html = await doc.convert();
  } else {
    const doc = await render(raw);
    meta.title = decodeEntities(String(await doc.getDocumentTitle({ sanitize: true })));
    for (const k of ['type', 'tags', 'status', 'summary', 'date']) {
      const v = doc.getAttribute(`jbake-${k}`);
      if (v != null) meta[k] = String(v);
    }
    if (!meta.date) meta.date = String(doc.getAttribute('revdate') ?? '');
    meta.__html = await doc.convert();
    body = raw;
  }

  const status = meta.status ?? 'published';
  if (status !== 'published') return null;

  return {
    slug,
    type: meta.type ?? 'post',
    title: meta.title ?? slug,
    origTitle: meta.payment_title ?? meta.title ?? slug,
    date: parseDate(meta.date),
    summary: meta.summary,
    tags: splitTags(meta.tags),
    price: meta.price,
    state: meta.state,
    format: meta.format,
    duration: meta.duration,
    html: meta.__html,
    lang: detectLang(meta.title + ' ' + body.slice(0, 4000)),
  };
}

// Old sign-up pages (dead Bootstrap forms posting to formspree); they redirect to /trainings/.
export const LEGACY_TRAINING = new Set(['training', 'course', 'workshop', 'workshop-online', 'consult']);

// Translations sit beside the page they translate: trainings/playwright-js.uk.adoc translates trainings/playwright-js.adoc.
// A translation carries text only (title, summary, format, body); price, state, type and the Portmone title stay in
// the main file, so the two languages can never disagree on what a course costs. Translations are not entries:
// they never reach posts(), trainings(), prices.json, the sitemap or RSS.
const TRANSLATION = /\.(uk)\.adoc$/;

let cache: Promise<Entry[]> | null = null;
export function allEntries(): Promise<Entry[]> {
  cache ??= Promise.all(walk(CONTENT_DIR).filter((f) => !TRANSLATION.test(f)).map(load)).then((l) => l.filter((e): e is Entry => e !== null));
  return cache;
}

let ukCache: Promise<Map<string, Entry>> | null = null;
function ukTranslations(): Promise<Map<string, Entry>> {
  ukCache ??= (async () => {
    const base = new Map((await allEntries()).map((e) => [e.slug, e]));
    const m = new Map<string, Entry>();
    for (const f of walk(CONTENT_DIR).filter((f) => TRANSLATION.test(f))) {
      const t = await load(f);
      if (!t) continue;
      const slug = t.slug.replace(/\.uk$/, '');
      const b = base.get(slug);
      if (!b) continue;
      m.set(slug, { ...b, title: t.title, summary: t.summary ?? b.summary, format: t.format, html: t.html, lang: 'uk' });
    }
    return m;
  })();
  return ukCache;
}

// The page in the reader's language: the Ukrainian translation when there is one, else the page itself.
export async function localized(e: Entry, ui: 'uk' | 'en'): Promise<Entry> {
  return ui === 'uk' ? ((await ukTranslations()).get(e.slug) ?? e) : e;
}

export async function posts(): Promise<Entry[]> {
  return (await allEntries())
    .filter((e) => e.type === 'post')
    .sort((a, b) => (b.date?.getTime() ?? 0) - (a.date?.getTime() ?? 0));
}

export async function trainings(): Promise<Entry[]> {
  return (await allEntries()).filter((e) => e.type === 'trainingPage');
}

export async function episodes(): Promise<Entry[]> {
  return (await allEntries())
    .filter((e) => e.type === 'podcastEpisode')
    .sort((a, b) => (b.date?.getTime() ?? 0) - (a.date?.getTime() ?? 0));
}

// Same rule as the old tags.ftl: trim, spaces to dashes.
export function tagSlug(tag: string) {
  return tag.trim().replace(/ /g, '-');
}

export async function allTags(): Promise<Map<string, Entry[]>> {
  const m = new Map<string, Entry[]>();
  for (const p of await posts()) for (const t of p.tags) {
    const k = tagSlug(t);
    m.set(k, [...(m.get(k) ?? []), p]);
  }
  return m;
}

export function fmtDate(d?: Date, ui: 'uk' | 'en' = 'en') {
  if (!d) return '';
  if (ui === 'uk') return d.toLocaleDateString('uk-UA', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' }).replace(/\s*р\.$/, '');
  return d.toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC' });
}
