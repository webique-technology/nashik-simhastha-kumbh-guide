import enDict from '@/messages/en.json';
import hiDict from '@/messages/hi.json';
import mrDict from '@/messages/mr.json';
import { DEFAULT_LOCALE, isValidLocale } from './i18n';

const DICTS = {
  en: enDict,
  hi: hiDict,
  mr: mrDict,
};

/**
 * Return the full message dictionary for a locale, falling back to English.
 */
export function getDictionary(locale) {
  const safe = isValidLocale(locale) ? locale : DEFAULT_LOCALE;
  return DICTS[safe] || DICTS[DEFAULT_LOCALE];
}

function getByPath(obj, path) {
  if (!obj || typeof path !== 'string') return undefined;
  return path.split('.').reduce((acc, part) => {
    if (acc == null || typeof acc !== 'object') return undefined;
    return acc[part];
  }, obj);
}

/**
 * Create a dot-path translator function with {var} interpolation and
 * automatic English fallback when a key is missing in the active locale.
 */
export function createTranslator(dict, fallbackDict = enDict) {
  return function t(key, vars) {
    let val = getByPath(dict, key);
    if (val === undefined) val = getByPath(fallbackDict, key);
    if (val === undefined) return key;
    if (typeof val !== 'string') return val;
    if (!vars || typeof vars !== 'object') return val;
    return val.replace(/\{(\w+)\}/g, (match, name) =>
      Object.prototype.hasOwnProperty.call(vars, name) ? String(vars[name]) : match
    );
  };
}
