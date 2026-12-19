import { describe, it, before, after } from 'node:test';
import assert from 'node:assert/strict';
import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { createServer } from 'vite';

const EXPECTED_NAV = {
  'zh-CN': ['第一季', '第二季'],
  'zh-TW': ['第一季', '第二季'],
  ko: ['시즌 1', '시즌 2'],
  en: ['Season 1', 'Season 2'],
  ja: ['シーズン 1', 'シーズン 2'],
  es: ['Temporada 1', 'Temporada 2'],
  fr: ['Saison 1', 'Saison 2'],
};

function setMockWindow(url) {
  const parsed = new URL(url);
  globalThis.window = {
    location: {
      href: parsed.toString(),
      search: parsed.search,
      hash: parsed.hash,
    },
    addEventListener: () => {},
    removeEventListener: () => {},
    history: {
      replaceState: () => {},
      pushState: () => {},
    },
    scrollTo: () => {},
  };
}

function decodeHtmlEntities(str) {
  return str
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#x27;/g, "'");
}

describe('SEO H1 and multilingual top navigation', () => {
  let vite;
  let App;
  let Season1View;
  let REPLICA_I18N;
  let getSeoEntry;
  let SUPPORTED_LANGUAGES;

  before(async () => {
    vite = await createServer({
      server: { middlewareMode: true },
      appType: 'custom',
      logLevel: 'error',
    });

    ({ App } = await vite.ssrLoadModule('/src/App.tsx'));
    ({ Season1View } = await vite.ssrLoadModule('/src/components/Season1View.tsx'));
    ({ REPLICA_I18N } = await vite.ssrLoadModule('/src/data/replicaTranslations.ts'));
    ({ getSeoEntry, SUPPORTED_LANGUAGES } = await vite.ssrLoadModule('/src/data/seo.ts'));
  });

  after(async () => {
    delete globalThis.window;
    await vite?.close();
  });

  it('defines localized season navigation labels and semantic H1 for every supported language', () => {
    for (const lang of SUPPORTED_LANGUAGES) {
      const i18n = REPLICA_I18N[lang];
      assert.deepEqual(
        [i18n.season1Nav, i18n.season2Nav],
        EXPECTED_NAV[lang],
        `Unexpected nav labels for ${lang}`
      );
      if (lang !== 'ko') {
        assert.notEqual(i18n.season1Nav, '시즌 1');
        assert.notEqual(i18n.season2Nav, '시즌 2');
      }

      for (const season of ['season-1', 'season-2']) {
        const seo = getSeoEntry(lang, season);
        assert.ok(seo.h1.trim().length > 0, `Missing H1 for ${lang}/${season}`);
        assert.notEqual(seo.h1, i18n.gateTitle, `H1 must not be name prompt for ${lang}/${season}`);
      }
    }
  });

  it('renders semantic H1, H2 name prompt, and localized nav for Season 2 across all languages', () => {
    for (const lang of SUPPORTED_LANGUAGES) {
      setMockWindow(`https://thecommnutiy.online/?lang=${lang}`);
      const html = renderToStaticMarkup(React.createElement(App));

      const h1Matches = [...html.matchAll(/<h1\b[^>]*>(.*?)<\/h1>/g)];
      assert.equal(h1Matches.length, 1, `Expected exactly one H1 for season-2 (${lang})`);
      const h1Text = decodeHtmlEntities(h1Matches[0][1]);
      const seo = getSeoEntry(lang, 'season-2');
      const i18n = REPLICA_I18N[lang];

      assert.equal(h1Text, seo.h1);
      assert.notEqual(h1Text, i18n.gateTitle);

      const h2Matches = [...html.matchAll(/<h2\b[^>]*class="gate__prompt"[^>]*>(.*?)<\/h2>/g)];
      assert.equal(h2Matches.length, 1, `Expected gate prompt H2 for season-2 (${lang})`);
      assert.equal(decodeHtmlEntities(h2Matches[0][1]), i18n.gateTitle);

      const s1Link = html.match(/<a\b[^>]*href="#season-1"[^>]*>(.*?)<\/a>/);
      const s2Link = html.match(/<a\b[^>]*href="#season-2"[^>]*>(.*?)<\/a>/);
      assert.ok(s1Link && s2Link, `Expected season links in nav for season-2 (${lang})`);
      assert.equal(decodeHtmlEntities(s1Link[1]), i18n.season1Nav);
      assert.equal(decodeHtmlEntities(s2Link[1]), i18n.season2Nav);
    }
  });

  it('renders semantic H1, H2 name prompt, and localized nav for Season 1 across all languages', () => {
    for (const lang of SUPPORTED_LANGUAGES) {
      setMockWindow(`https://thecommnutiy.online/?lang=${lang}&season=1`);
      const html = renderToStaticMarkup(
        React.createElement(Season1View, {
          currentLang: lang,
          onLanguageChange: () => {},
          onSwitchSeason: () => {},
        })
      );

      const h1Matches = [...html.matchAll(/<h1\b[^>]*>(.*?)<\/h1>/g)];
      assert.equal(h1Matches.length, 1, `Expected exactly one H1 for season-1 (${lang})`);
      const h1Text = decodeHtmlEntities(h1Matches[0][1]);
      const seo = getSeoEntry(lang, 'season-1');
      const i18n = REPLICA_I18N[lang];

      assert.equal(h1Text, seo.h1);
      assert.notEqual(h1Text, i18n.gateTitle);

      const h2Matches = [...html.matchAll(/<h2\b[^>]*class="gate__prompt"[^>]*>(.*?)<\/h2>/g)];
      assert.equal(h2Matches.length, 1, `Expected gate prompt H2 for season-1 (${lang})`);
      assert.equal(decodeHtmlEntities(h2Matches[0][1]), i18n.gateTitle);

      const s1Link = html.match(/<a\b[^>]*href="#season-1"[^>]*>(.*?)<\/a>/);
      const s2Link = html.match(/<a\b[^>]*href="#season-2"[^>]*>(.*?)<\/a>/);
      assert.ok(s1Link && s2Link, `Expected season links in nav for season-1 (${lang})`);
      assert.equal(decodeHtmlEntities(s1Link[1]), i18n.season1Nav);
      assert.equal(decodeHtmlEntities(s2Link[1]), i18n.season2Nav);
    }
  });
});
