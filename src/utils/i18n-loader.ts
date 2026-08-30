/**
 * Internationalization (i18n) Loader
 *
 * Loads translations for the current language and provides a `t` function
 * for use in Astro components.
 *
 * @module i18n-loader
 */

import { loadTranslations, createTranslator, getLanguageFromUrl, type Translations } from './i18n';

/**
 * Gets the translation function for the current language
 * Use this in Astro page/component frontmatter
 */
export async function getTranslator() {
  const lang = getLanguageFromUrl(Astro.url);
  const translations = await loadTranslations(lang);
  return { t: createTranslator(translations), lang };
}

/**
 * Gets available language links for the language switcher
 */
export function getLanguageLinks() {
  return [
    { code: 'zh', name: '中文', href: getLanguageFromUrl(Astro.url) === 'zh' ? '#' : Astro.url.pathname.replace('/en/', '/') },
    { code: 'en', name: 'English', href: getLanguageFromUrl(Astro.url) === 'en' ? '#' : '/en' + (Astro.url.pathname === '/' ? '' : Astro.url.pathname) },
  ];
}