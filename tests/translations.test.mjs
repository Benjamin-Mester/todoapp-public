import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('../', import.meta.url));

const languages = ['en', 'fr', 'it', 'es', 'pt', 'nl', 'ro'];

function readLanguage(language) {
  const path = join(root, 'public', 'i18n', language + '.json');
  return JSON.parse(readFileSync(path, 'utf8'));
}

// Convert nested translation objects into a map of full keys.
function flatten(value, prefix = '', result = new Map()) {
  if (typeof value === 'string') {
    assert.ok(prefix, 'A translation must have a key');
    assert.ok(value.trim(), 'Empty translation: ' + prefix);
    assert.ok(!result.has(prefix), 'Duplicate translation path: ' + prefix);
    result.set(prefix, value);
  } else {
    assert.ok(
      value !== null && typeof value === 'object' && !Array.isArray(value),
      'Expected a translation object or string at ' + prefix
    );

    assert.ok(Object.keys(value).length, 'Empty translation group: ' + prefix);

    for (const [key, child] of Object.entries(value)) {
      flatten(child, prefix ? prefix + '.' + key : key, result);
    }
  }

  return result;
}

function translations(language) {
  return flatten(readLanguage(language));
}

// Find named interpolation parameters such as {{id}} and {{count}}.
function parameters(value) {
  return [...new Set(
    [...value.matchAll(/\{\{\s*([^{}]+?)\s*\}\}/g)]
      .map(match => match[1].trim())
  )].sort();
}

function sourceFiles(directory) {
  return readdirSync(directory, { withFileTypes: true })
    .flatMap(entry => {
      const path = join(directory, entry.name);

      if (entry.isDirectory()) return sourceFiles(path);

      return /\.(ts|html)$/.test(entry.name) &&
        !entry.name.endsWith('.spec.ts') ? [path] : [];
    });
}

test('All seven languages contain valid, non-empty translation strings', () => {
  for (const language of languages) {
    assert.ok(translations(language).size > 0, 'Empty catalog: ' + language);
  }
});

test('All supported languages have identical translation key sets', () => {
  const en = translations('en');

  for (const language of languages) {
    const catalog = translations(language);

    assert.deepEqual(
      [...en.keys()].filter(key => !catalog.has(key)),
      [],
      'Missing translations in ' + language
    );
    assert.deepEqual(
      [...catalog.keys()].filter(key => !en.has(key)),
      [],
      'Unexpected translations in ' + language
    );
  }
});

test('Interpolation parameters match across all supported languages', () => {
  const en = translations('en');

  for (const language of languages) {
    const catalog = translations(language);

    for (const [key, value] of en) {
      assert.ok(catalog.has(key), language + ': Missing translation: ' + key);
      assert.deepEqual(
        parameters(value),
        parameters(catalog.get(key)),
        language + ': Interpolation mismatch: ' + key
      );
    }
  }
});

test('Literal translation keys in application source exist in all supported languages', () => {
  const catalogs = languages.map(language => [language, translations(language)]);
  const missing = new Set();

  // Match the project's GROUP.key convention in TypeScript and HTML.
  // This includes key constants, option labels and translate-pipe arguments.
  const keyPattern = /['"]([A-Z][A-Z0-9_]*(?:\.[A-Za-z0-9_]+)+)['"]/g;

  for (const file of sourceFiles(join(root, 'src', 'app'))) {
    const source = readFileSync(file, 'utf8');

    for (const match of source.matchAll(keyPattern)) {
      const key = match[1];
      for (const [language, catalog] of catalogs) {
        if (!catalog.has(key)) missing.add(language + ': ' + key + ' (' + file + ')');
      }
    }
  }

  assert.deepEqual([...missing], [], 'Missing literal translation keys');
});

test('Dynamic task status and priority keys exist in all supported languages', () => {
  const requiredKeys = [
    'STATUS.pending',
    'STATUS.in_progress',
    'STATUS.completed',
    'PRIORITY.low',
    'PRIORITY.medium',
    'PRIORITY.high'
  ];

  for (const language of languages) {
    const values = translations(language);

    for (const key of requiredKeys) {
      assert.ok(values.has(key), language + ': missing ' + key);
    }
  }
});
