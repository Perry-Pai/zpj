/**
 * Internationalization (i18n) Utilities
 *
 * Provides translation functions for multi-language support.
 * Loads translations from JSON files in src/i18n/
 *
 * @module i18n
 */

// Supported languages
export type SupportedLang = 'zh' | 'en';

// Translation keys structure - flat structure to avoid conflicts
export interface Translations {
  // Navigation
  'nav.home': string;
  'nav.projects': string;
  'nav.about': string;
  'nav.contact': string;

  // Hero
  'hero.caseStudyLabel': string;
  'hero.title': string;
  'hero.titleAccent': string;
  'hero.subtitle': string;
  'hero.ctaProjects': string;
  'hero.ctaContact': string;
  'hero.location': string;
  'hero.availability': string;
  'hero.availabilityLabel': string;

  // Home
  'home.featuredProjects': string;
  'home.featuredDescription': string;
  'home.allProjects': string;
  'home.allProjectsDescription': string;
  'home.viewAllProjects': string;
  'home.ctaTitle': string;
  'home.ctaDescription': string;
  'home.ctaButton': string;

  // Common
  'common.readCase': string;
  'common.year': string;
  'common.person': string;
  'common.loading': string;
  'common.error': string;

  // Projects
  'projects.caseLabel': string;
  'projects.specifications': string;
  'projects.overview': string;
  'projects.problem': string;
  'projects.constraints': string;
  'projects.approach': string;
  'projects.keyDecisions': string;
  'projects.reasoning': string;
  'projects.alternatives': string;
  'projects.techStack': string;
  'projects.impact': string;
  'projects.learnings': string;
  'projects.gallery': string;
  'projects.relatedProjects': string;
  'projects.ctaTitle': string;
  'projects.ctaDescription': string;
  'projects.ctaContact': string;
  'projects.ctaViewAll': string;
  'projects.status.completed': string;
  'projects.status.ongoing': string;
  'projects.status.archived': string;
  'projects.duration': string;
  'projects.teamSize': string;

  // About
  'about.title': string;
  'about.subtitle': string;
  'about.experience': string;
  'about.education': string;
  'about.skills': string;
  'about.philosophy': string;
  'about.skills.design': string;
  'about.skills.engineering': string;
  'about.skills.emerging': string;
  'about.skills.process': string;
  'about.philosophy.items.0.title': string;
  'about.philosophy.items.0.desc': string;
  'about.philosophy.items.1.title': string;
  'about.philosophy.items.1.desc': string;
  'about.philosophy.items.2.title': string;
  'about.philosophy.items.2.desc': string;
  'about.ctaTitle': string;
  'about.ctaDescription': string;
  'about.ctaButton': string;
  'about.location': string;
  'about.email': string;
  'about.phone': string;
  'about.availability': string;
  'about.openToWork': string;

  // Contact
  'contact.title': string;
  'contact.subtitle': string;
  'contact.getInTouch': string;
  'contact.intro': string;
  'contact.email': string;
  'contact.phone': string;
  'contact.wechat': string;
  'contact.scanQR': string;
  'contact.wechatCaption': string;
  'contact.available': string;
  'contact.availabilityNote': string;
  'contact.sendMessage': string;
  'contact.name': string;
  'contact.emailLabel': string;
  'contact.subject': string;
  'contact.selectSubject': string;
  'contact.subject.project': string;
  'contact.subject.collaboration': string;
  'contact.subject.speaking': string;
  'contact.subject.other': string;
  'contact.message': string;
  'contact.messagePlaceholder': string;
  'contact.send': string;
  'contact.sending': string;
  'contact.successTitle': string;
  'contact.successMessage': string;
  'contact.errorTitle': string;
  'contact.errorMessage': string;
  'contact.formNote': string;
  'contact.socialTitle': string;

  // Footer
  'footer.copyright': string;
  'footer.builtWith': string;
}

/**
 * Loads translation file for the given language
 */
export async function loadTranslations(lang: SupportedLang): Promise<Translations> {
  try {
    const module = await import(`../i18n/${lang}.json`);
    return module.default as Translations;
  } catch {
    // Fallback to English
    const module = await import('../i18n/en.json');
    return module.default as Translations;
  }
}

/**
 * Creates a typed translation function
 */
export function createTranslator(t: Translations) {
  return function translate(key: string, params?: Record<string, string | number>): string {
    let value: unknown = t[key];
    
    if (typeof value !== 'string') return key;
    
    // Replace parameters
    if (params) {
      return value.replace(/\{(\w+)\}/g, (match, paramKey) => {
        return String(params[paramKey] ?? match);
      });
    }
    
    return value;
  };
}

/**
 * Detects language from URL path
 */
export function getLanguageFromUrl(url: URL): SupportedLang {
  const pathname = url.pathname;
  if (pathname.startsWith('/en/') || pathname === '/en') return 'en';
  return 'zh';
}

/**
 * Generates alternate language URLs for hreflang
 */
export function getAlternateUrls(url: URL): Record<string, string> {
  const baseUrl = url.origin;
  const pathname = url.pathname;
  
  if (pathname.startsWith('/en/')) {
    return {
      zh: baseUrl + pathname.replace('/en/', '/'),
      en: baseUrl + pathname,
    };
  } else if (pathname === '/en') {
    return {
      zh: baseUrl + '/',
      en: baseUrl + '/en',
    };
  } else {
    const zhPath = pathname === '/' ? '/' : pathname;
    const enPath = pathname === '/' ? '/en' : `/en${pathname}`;
    return {
      zh: baseUrl + zhPath,
      en: baseUrl + enPath,
    };
  }
}