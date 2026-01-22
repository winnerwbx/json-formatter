import en from './locales/en';
import zhCN from './locales/zh-CN';
import zhTW from './locales/zh-TW';

export type Locale = 'en' | 'zh-CN' | 'zh-TW';

export const locales = {
  en: {
    code: 'en' as Locale,
    name: 'English',
    translations: en,
  },
  'zh-CN': {
    code: 'zh-CN' as Locale,
    name: '简体中文',
    translations: zhCN,
  },
  'zh-TW': {
    code: 'zh-TW' as Locale,
    name: '繁體中文',
    translations: zhTW,
  },
} as const;

export type TranslationKey = keyof typeof en;

// 检测浏览器语言
export function detectBrowserLanguage(): Locale {
  if (typeof window === 'undefined') return 'en';
  
  const browserLang = navigator.language || (navigator as any).userLanguage;
  
  // 检测语言
  if (browserLang.startsWith('zh')) {
    if (browserLang.toLowerCase().includes('tw') || 
        browserLang.toLowerCase().includes('hongkong') ||
        browserLang.toLowerCase().includes('hk')) {
      return 'zh-TW';
    }
    return 'zh-CN';
  }
  
  // 默认返回英文
  return 'en';
}

// 从 localStorage 获取保存的语言设置
export function getSavedLocale(): Locale | null {
  if (typeof window === 'undefined') return null;
  
  try {
    const saved = localStorage.getItem('json-formatter-locale');
    if (saved && (saved === 'en' || saved === 'zh-CN' || saved === 'zh-TW')) {
      return saved as Locale;
    }
  } catch (e) {
    console.error('Failed to load locale from localStorage:', e);
  }
  
  return null;
}

// 保存语言设置到 localStorage
export function saveLocale(locale: Locale): void {
  if (typeof window === 'undefined') return;
  
  try {
    localStorage.setItem('json-formatter-locale', locale);
  } catch (e) {
    console.error('Failed to save locale to localStorage:', e);
  }
}

// 获取当前语言
export function getCurrentLocale(): Locale {
  const saved = getSavedLocale();
  if (saved) return saved;
  
  const detected = detectBrowserLanguage();
  return detected;
}

// 翻译函数
export function t(key: TranslationKey, locale: Locale = getCurrentLocale()): string {
  const translations = locales[locale].translations;
  return translations[key] || key;
}
