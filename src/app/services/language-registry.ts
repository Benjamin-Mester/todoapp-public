// Central registry of supported application languages.
export const SUPPORTED_LANGUAGES = [
  'en', 'fr', 'it', 'es', 'pt', 'nl', 'ro',
  'de', 'pl', 'ru', 'uk', 'sv', 'el', 'tr',
  'hu', 'fi', 'cs', 'zh-CN', 'ja', 'ko', 'hi',
  'id', 'vi', 'th', 'ar', 'he', 'fa', 'eo',
  'la', 'is',
  'fr-CA', 'fr-BE', 'fr-CH', 'fr-LU',
  'br', 'oc', 'co', 'eu', 'ca', 'gsw-FR', 'frp', 'pcd', 'und-x-normand', 'und-x-gallo', 'wa',
  'gcf-GP', 'gcf-MQ', 'rcf', 'gcr', 'ty', 'wls', 'fud', 'dhv',
  'da', 'nb', 'sk', 'sl', 'bg', 'hr', 'sr-Cyrl', 'et', 'lv', 'lt'
] as const;

export type AppLanguage = typeof SUPPORTED_LANGUAGES[number];

export function isAppLanguage(value: unknown): value is AppLanguage {
  return SUPPORTED_LANGUAGES.some(language => language === value);
}

export interface LanguageOption {
  code: AppLanguage;
  name: string;
  englishName: string;
  flag: string | null;
  badge?: string;
  direction: 'ltr' | 'rtl';
}

const LANGUAGE_DETAILS: Record<AppLanguage, Omit<LanguageOption, 'code'>> = {
  "en": { name: "English", englishName: "English", flag: "flags/gb.png", direction: "ltr" },
  "fr": { name: "Français (France)", englishName: "French (France)", flag: "flags/fr.png", direction: "ltr" },
  "it": { name: "Italiano", englishName: "Italian", flag: "flags/it.png", direction: "ltr" },
  "es": { name: "Español", englishName: "Spanish", flag: "flags/es.png", direction: "ltr" },
  "pt": { name: "Português", englishName: "Portuguese", flag: "flags/pt.png", direction: "ltr" },
  "nl": { name: "Nederlands", englishName: "Dutch", flag: "flags/nl.png", direction: "ltr" },
  "ro": { name: "Română", englishName: "Romanian", flag: "flags/ro.png", direction: "ltr" },
  "de": { name: "Deutsch", englishName: "German", flag: "flags/de.png", direction: "ltr" },
  "pl": { name: "Polski", englishName: "Polish", flag: "flags/pl.png", direction: "ltr" },
  "ru": { name: "Русский", englishName: "Russian", flag: "flags/ru.png", direction: "ltr" },
  "uk": { name: "Українська", englishName: "Ukrainian", flag: "flags/ua.png", direction: "ltr" },
  "sv": { name: "Svenska", englishName: "Swedish", flag: "flags/se.png", direction: "ltr" },
  "el": { name: "Ελληνικά", englishName: "Greek", flag: "flags/gr.png", direction: "ltr" },
  "tr": { name: "Türkçe", englishName: "Turkish", flag: "flags/tr.png", direction: "ltr" },
  "hu": { name: "Magyar", englishName: "Hungarian", flag: "flags/hu.png", direction: "ltr" },
  "fi": { name: "Suomi", englishName: "Finnish", flag: "flags/fi.png", direction: "ltr" },
  "cs": { name: "Čeština", englishName: "Czech", flag: "flags/cz.png", direction: "ltr" },
  "zh-CN": { name: "简体中文", englishName: "Chinese (Simplified)", flag: "flags/cn.png", direction: "ltr" },
  "ja": { name: "日本語", englishName: "Japanese", flag: "flags/jp.png", direction: "ltr" },
  "ko": { name: "한국어", englishName: "Korean", flag: "flags/kr.png", direction: "ltr" },
  "hi": { name: "हिन्दी", englishName: "Hindi", flag: "flags/in.png", direction: "ltr" },
  "id": { name: "Bahasa Indonesia", englishName: "Indonesian", flag: "flags/id.png", direction: "ltr" },
  "vi": { name: "Tiếng Việt", englishName: "Vietnamese", flag: "flags/vn.png", direction: "ltr" },
  "th": { name: "ไทย", englishName: "Thai", flag: "flags/th.png", direction: "ltr" },
  "ar": { name: "العربية", englishName: "Arabic", flag: "flags/sa.png", direction: "rtl" },
  "he": { name: "עברית", englishName: "Hebrew", flag: "flags/il.png", direction: "rtl" },
  "fa": { name: "فارسی", englishName: "Persian", flag: "flags/ir.png", direction: "rtl" },
  "eo": { name: "Esperanto", englishName: "Esperanto", flag: null, direction: "ltr" },
  "la": { name: "Latina", englishName: "Latin", flag: null, direction: "ltr" },
  "is": { name: "Íslenska", englishName: "Icelandic", flag: "flags/is.png", direction: "ltr" },
  "fr-CA": { name: "Français (Canada)", englishName: "French (Canada)", flag: "flags/ca.png", direction: "ltr" },
  "fr-BE": { name: "Français (Belgique)", englishName: "French (Belgium)", flag: "flags/be.png", direction: "ltr" },
  "fr-CH": { name: "Français (Suisse)", englishName: "French (Switzerland)", flag: "flags/ch.png", direction: "ltr" },
  "fr-LU": { name: "Français (Luxembourg)", englishName: "French (Luxembourg)", flag: "flags/lu.png", direction: "ltr" },
  "br": { name: "[β/FR] Brezhoneg", englishName: "Breton", flag: null, direction: "ltr" },
  "oc": { name: "[β/FR] Occitan", englishName: "Occitan", flag: null, direction: "ltr" },
  "co": { name: "[β/FR] Corsu", englishName: "Corsican", flag: null, direction: "ltr" },
  "eu": { name: "[β/FR] Euskara", englishName: "Basque", flag: null, direction: "ltr" },
  "ca": { name: "[β/FR] Català", englishName: "Catalan", flag: null, direction: "ltr" },
  "gsw-FR": { name: "[β/FR] Elsässisch", englishName: "Alsatian", flag: null, direction: "ltr" },
  "frp": { name: "[β/FR] Arpitan", englishName: "Arpitan (Franco-Provençal)", flag: null, direction: "ltr" },
  "pcd": { name: "[β/FR] Picard", englishName: "Picard", flag: null, direction: "ltr" },
  "und-x-normand": { name: "[β/FR] Normaund", englishName: "Norman", flag: null, badge: "NOR", direction: "ltr" },
  "und-x-gallo": { name: "[β/FR] Galo", englishName: "Gallo", flag: null, badge: "GAL", direction: "ltr" },
  "wa": { name: "[β/FR] Walon", englishName: "Walloon", flag: null, direction: "ltr" },
  "gcf-GP": { name: "[β/FR] Kréyòl Gwadloup", englishName: "Guadeloupean Creole", flag: null, badge: "GP", direction: "ltr" },
  "gcf-MQ": { name: "[β/FR] Kréyòl Matinik", englishName: "Martinican Creole", flag: null, badge: "MQ", direction: "ltr" },
  "rcf": { name: "[β/FR] Kréol Rényon", englishName: "Réunion Creole", flag: null, direction: "ltr" },
  "gcr": { name: "[β/FR] Kréyòl Gwiyann", englishName: "French Guianese Creole", flag: null, direction: "ltr" },
  "ty": { name: "[β/FR] Reo Tahiti", englishName: "Tahitian", flag: null, direction: "ltr" },
  "wls": { name: "[β/FR] Fakaʻuvea", englishName: "Wallisian", flag: null, direction: "ltr" },
  "fud": { name: "[β/FR] Fakafutuna", englishName: "Futunan", flag: null, direction: "ltr" },
  "dhv": { name: "[β/FR] Drehu", englishName: "Drehu", flag: null, direction: "ltr" },
  "da": { name: "Dansk", englishName: "Danish", flag: "flags/dk.png", direction: "ltr" },
  "nb": { name: "Norsk bokmål", englishName: "Norwegian Bokmål", flag: "flags/no.png", direction: "ltr" },
  "sk": { name: "Slovenčina", englishName: "Slovak", flag: "flags/sk.png", direction: "ltr" },
  "sl": { name: "Slovenščina", englishName: "Slovenian", flag: "flags/si.png", direction: "ltr" },
  "bg": { name: "Български", englishName: "Bulgarian", flag: "flags/bg.png", direction: "ltr" },
  "hr": { name: "Hrvatski", englishName: "Croatian", flag: "flags/hr.png", direction: "ltr" },
  "sr-Cyrl": { name: "Српски (ћирилица)", englishName: "Serbian (Cyrillic)", flag: "flags/rs.png", direction: "ltr" },
  "et": { name: "Eesti", englishName: "Estonian", flag: "flags/ee.png", direction: "ltr" },
  "lv": { name: "Latviešu", englishName: "Latvian", flag: "flags/lv.png", direction: "ltr" },
  "lt": { name: "Lietuvių", englishName: "Lithuanian", flag: "flags/lt.png", direction: "ltr" },
};

export function getLanguageOption(code: AppLanguage): LanguageOption {
  return { code, ...LANGUAGE_DETAILS[code] };
}
