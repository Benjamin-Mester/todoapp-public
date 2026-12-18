import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('../', import.meta.url));

const languages = [
  'en', 'fr', 'it', 'es', 'pt', 'nl', 'ro',
  'de', 'pl', 'ru', 'uk', 'sv', 'el', 'tr', 'hu', 'fi', 'cs',
  'zh-CN', 'ja', 'ko', 'hi', 'id', 'vi', 'th',
  'ar', 'he', 'fa', 'eo', 'la', 'is',
  'fr-CA', 'fr-BE', 'fr-CH', 'fr-LU',
  'br', 'oc', 'co', 'eu', 'ca', 'gsw-FR', 'frp', 'pcd', 'und-x-normand', 'und-x-gallo', 'wa',
  'gcf-GP', 'gcf-MQ', 'rcf', 'gcr', 'ty', 'wls', 'fud', 'dhv',
  'da', 'nb', 'sk', 'sl', 'bg', 'hr', 'sr-Cyrl', 'et', 'lv', 'lt'
];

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

test('All 63 languages contain valid, non-empty translation strings', () => {
  const files = readdirSync(join(root, 'public', 'i18n'))
    .filter(file => file.endsWith('.json')).sort();
  assert.deepEqual(files, languages.map(language => language + '.json').sort());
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

// CSV import must recognize every header and enum label the exporter uses.
// Node 24 supports importing this data-only TypeScript module.
test('CSV locales match all 63 translation catalogs and have unambiguous CSV profiles', async () => {
  const { CSV_LOCALES } = await import('../src/app/task-transfer/task-csv-locales.ts');
  assert.deepEqual(Object.keys(CSV_LOCALES).sort(), [...languages].sort());

  const headerKeys = [
    'DETAIL.ID', 'OVERVIEW.TITLE', 'OVERVIEW.DESCRIPTION', 'OVERVIEW.EMAIL',
    'OVERVIEW.PRIORITY', 'DETAIL.ASSIGNED_TO', 'OVERVIEW.TASK_FROM',
    'DETAIL.CREATION_DATE', 'OVERVIEW.DUE_DATE', 'OVERVIEW.STATUS'
  ];
  const normalize = value => value.trim().normalize('NFC').toLowerCase();
  const headerSignatures = new Map();

  for (const language of languages) {
    const catalog = translations(language);
    const locale = CSV_LOCALES[language];
    assert.deepEqual(locale.headers, headerKeys.map(key => catalog.get(key)),
      language + ': CSV headers differ from export translations');

    const normalizedHeaders = locale.headers.map(normalize);
    assert.equal(new Set(normalizedHeaders).size, headerKeys.length,
      language + ': duplicate CSV headers');
    const signature = JSON.stringify([...normalizedHeaders].sort());
    // Shared headers are safe only if they mean exactly the same fields
    // and use the same normalized status/priority labels.
    const profile = {
      headers: normalizedHeaders,
      priority: Object.fromEntries(Object.entries(locale.priority).map(([key, label]) => [key, normalize(label)])),
      status: Object.fromEntries(Object.entries(locale.status).map(([key, label]) => [key, normalize(label)]))
    };
    if (headerSignatures.has(signature)) {
      assert.deepEqual(profile, headerSignatures.get(signature),
        language + ': shared CSV headers have incompatible field or enum meanings');
    } else {
      headerSignatures.set(signature, profile);
    }

    for (const [group, values] of [
      ['PRIORITY', locale.priority], ['STATUS', locale.status]
    ]) {
      const labels = Object.values(values).map(normalize);
      assert.equal(new Set(labels).size, labels.length, language + ': duplicate ' + group + ' labels');
      for (const [key, label] of Object.entries(values)) {
        assert.equal(label, catalog.get(group + '.' + key), language + ': CSV mismatch ' + group + '.' + key);
        for (const otherKey of Object.keys(values).filter(other => other !== key)) {
          assert.notEqual(normalize(label), normalize(otherKey),
            language + ': ambiguous canonical ' + group + ' value ' + key);
        }
      }
    }
  }
});

test('Experimental regional catalogs have translated content and visible fallback markers', () => {
  const experimental = ['br', 'oc', 'co', 'eu', 'ca', 'gsw-FR', 'frp', 'pcd', 'und-x-normand', 'und-x-gallo', 'wa', 'gcf-GP', 'gcf-MQ', 'rcf', 'gcr', 'ty', 'wls', 'fud', 'dhv'];
  const registry = readFileSync(join(root, 'src', 'app', 'services', 'language-registry.ts'), 'utf8');
  const french = translations('fr');
  for (const language of experimental) {
    const values = translations(language);
    const changed = [...values].filter(([key, value]) => value !== french.get(key));
    assert.ok(changed.length > 0, language + ': no regional translations');
    assert.ok(changed.length < values.size, language + ': preview must be reviewed before promotion');
    assert.ok(registry.includes(JSON.stringify(language) + ': { name: "[β/FR] '),
      language + ': missing experimental/fallback marker');
  }
});
