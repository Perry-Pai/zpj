/**
 * Site Configuration
 *
 * Centralized configuration for the entire site, loaded from environment variables.
 * This approach keeps sensitive data and site-specific values out of the codebase
 * while maintaining type safety through the Config interface.
 *
 * @module config
 */

import type { SupportedLang } from './utils/i18n';

/**
 * Site-wide configuration interface
 */
export interface SiteConfig {
  /** Site URL (canonical) */
  url: string;
  /** Site title */
  title: string;
  /** Site description for SEO */
  description: string;
  /** Default language */
  defaultLanguage: SupportedLang;
  /** Supported languages */
  languages: SupportedLang[];
  /** Author/Portfolio owner information */
  author: {
    name: string;
    title: string;
    bio: string;
    email: string;
    phone: string;
    location: string;
    avatar: string | null;
    social: {
      github: string;
      linkedin: string;
      behance: string;
      twitter: string;
      email: string;
    };
  };
  /** Navigation items */
  navigation: Array<{
    label: string;
    href: string;
    i18nKey?: string;
  }>;
  /** Footer configuration */
  footer: {
    copyright: string;
    links: Array<{
      label: string;
      href: string;
    }>;
  };
}

/**
 * Load site configuration from environment variables with defaults
 */
export function getSiteConfig(): SiteConfig {
  const url = import.meta.env.SITE_URL || 'https://perry-pai.vercel.app';
  const defaultLanguage = (import.meta.env.SITE_LANGUAGE as SupportedLang) || 'zh';

  return {
    url,
    title: '张派尧 (Paiyao Zhang) — Industrial Designer',
    description: 'Industrial Designer specializing in hardware product design, modular systems, and manufacturing-ready solutions. Case studies: YUEDAO RoboLite, Portable Generator, and more.',
    defaultLanguage,
    languages: ['zh', 'en'],
    author: {
      name: '张派尧 / Paiyao Zhang',
      title: 'Senior Industrial Designer',
      bio: '专注硬件产品全生命周期设计 · 模块化架构 · 量产落地。从概念到量产的全流程设计经验，擅长模块化产品架构设计、CMF 策略、供应链协同。',
      email: '854250393@qq.com',
      phone: '+86 130 0394 0021',
      location: 'Shenzhen / Hong Kong',
      avatar: null,
      social: {
        github: 'https://github.com/Perry-Pai',
        linkedin: '',
        behance: '',
        twitter: '',
        email: '854250393@qq.com',
      },
    },
    navigation: [
      { label: '首页', href: '/', i18nKey: 'nav.home' },
      { label: '项目', href: '/projects', i18nKey: 'nav.projects' },
      { label: '关于', href: '/about', i18nKey: 'nav.about' },
      { label: '联系', href: '/contact', i18nKey: 'nav.contact' },
    ],
    footer: {
      copyright: `© ${new Date().getFullYear()} 张派尧. All rights reserved.`,
      links: [
        { label: '隐私政策', href: '/privacy' },
        { label: '服务条款', href: '/terms' },
      ],
    },
  };
}

/** Site configuration instance */
export const siteConfig = getSiteConfig();

/** Type-safe access to site config */
export type SiteConfigType = typeof siteConfig;