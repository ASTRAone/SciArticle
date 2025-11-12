import { initReactI18next } from 'react-i18next';

import i18next, { Resource } from 'i18next';
import Backend from 'i18next-http-backend';
import TimeAgo from 'javascript-time-ago';
import en from 'javascript-time-ago/locale/en';
import ru from 'javascript-time-ago/locale/ru';

import { StorageService } from './services/StorageService';
import { localizationRu } from '../public/locales/ru/translationRu.ts';
import { localizationEn } from '../public/locales/en/translationEn.ts';

TimeAgo.addDefaultLocale(en);
TimeAgo.addLocale(ru);

const storageService = StorageService.getInstance();

export const getLanguage = (): string => {
  const _language = storageService.getItem('language') ?? 'ru';
  return _language as string;
};

const resources: Resource = {
  ru: {
    translation: localizationRu,
  },
  en: {
    translation: localizationEn,
  },
};

i18next
  .use(initReactI18next)
  .use(Backend)
  .init({
    resources,
    lng: localStorage.getItem('lang') ?? 'ru',
    fallbackLng: ['ru', 'en'],
    interpolation: {
      escapeValue: false,
    },
  });

export default i18next;
