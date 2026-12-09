import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('../', import.meta.url));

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

test('English and French contain valid, non-empty translation strings', () => {
  assert.ok(translations('en').size > 0);
  assert.ok(translations('fr').size > 0);
});

test('English and French have identical translation key sets', () => {
  const en = translations('en');
  const fr = translations('fr');
  const missingInFrench = [...en.keys()].filter(key => !fr.has(key));
  const missingInEnglish = [...fr.keys()].filter(key => !en.has(key));

  assert.deepEqual(missingInFrench, [], 'Missing French translations');
  assert.deepEqual(missingInEnglish, [], 'Missing English translations');
});

test('Interpolation parameters match between English and French', () => {
  const en = translations('en');
  const fr = translations('fr');

  for (const [key, value] of en) {
    assert.ok(fr.has(key), 'Missing French translation: ' + key);
    assert.deepEqual(parameters(value), parameters(fr.get(key)),
      'Interpolation mismatch: ' + key);
  }
});

test('Literal translation keys in application source exist in both languages', () => {
  const en = translations('en');
  const fr = translations('fr');
  const missing = new Set();

  // Match the project's GROUP.key convention in TypeScript and HTML.
  // This includes key constants, option labels and translate-pipe arguments.
  const keyPattern = /['"]([A-Z][A-Z0-9_]*(?:\.[A-Za-z0-9_]+)+)['"]/g;

  for (const file of sourceFiles(join(root, 'src', 'app'))) {
    const source = readFileSync(file, 'utf8');

    for (const match of source.matchAll(keyPattern)) {
      const key = match[1];
      if (!en.has(key)) missing.add('en: ' + key + ' (' + file + ')');
      if (!fr.has(key)) missing.add('fr: ' + key + ' (' + file + ')');
    }
  }

  assert.deepEqual([...missing], [], 'Missing literal translation keys');
});

test('Dynamic task status and priority keys exist in both languages', () => {
  const requiredKeys = [
    'STATUS.pending',
    'STATUS.in_progress',
    'STATUS.completed',
    'PRIORITY.low',
    'PRIORITY.medium',
    'PRIORITY.high'
  ];

  for (const language of ['en', 'fr']) {
    const values = translations(language);

    for (const key of requiredKeys) {
      assert.ok(values.has(key), language + ': missing ' + key);
    }
  }
});
