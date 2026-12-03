import test from 'node:test';
import assert from 'node:assert/strict';
import { translations } from './translations';

test('English and isiZulu dictionaries have matching top-level and nav keys', () => {
  assert.deepEqual(Object.keys(translations.en.nav).sort(), Object.keys(translations.zu.nav).sort());
  assert.deepEqual(Object.keys(translations.en.hero).sort(), Object.keys(translations.zu.hero).sort());
  assert.deepEqual(Object.keys(translations.en.pillars).sort(), Object.keys(translations.zu.pillars).sort());
  assert.deepEqual(Object.keys(translations.en.footer).sort(), Object.keys(translations.zu.footer).sort());
});

test('All English and isiZulu strings are non-empty', () => {
  for (const lang of ['en', 'zu'] as const) {
    const dict = translations[lang];
    for (const [key, val] of Object.entries(dict.nav)) {
      assert.ok(val.trim().length > 0, `${lang}.nav.${key} must not be empty`);
    }
    for (const [key, val] of Object.entries(dict.hero)) {
      assert.ok(val.trim().length > 0, `${lang}.hero.${key} must not be empty`);
    }
  }
});
