import '@testing-library/jest-dom/vitest';
import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import config from '@plone/registry';
import installBlocks from './config/blocks';
import en from './locales/en/common.json';

i18n.use(initReactI18next).init({
  lng: 'en',
  fallbackLng: 'en',
  defaultNS: 'common',
  resources: { en: { common: en } },
  interpolation: { escapeValue: false },
});

// The block, as the add-on installs it, with its `validUrls`.
config.set('blocks', { blocksConfig: {} } as typeof config.blocks);
installBlocks(config);
