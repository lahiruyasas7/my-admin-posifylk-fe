/** @type {import('next-i18next').UserConfig} */
// const invariant = require('tiny-invariant');
const path = require('path');

// Provide default values if environment variables are not set
const DEFAULT_LANGUAGE = process.env.NEXT_PUBLIC_DEFAULT_LANGUAGE || 'en';
const AVAILABLE_LANGUAGES = process.env.NEXT_PUBLIC_AVAILABLE_LANGUAGES || 'en';
const ENABLE_MULTI_LANG = process.env.NEXT_PUBLIC_ENABLE_MULTI_LANG === 'false';

// // Check if required environment variables are set
// invariant(
//   DEFAULT_LANGUAGE,
//   'NEXT_PUBLIC_DEFAULT_LANGUAGE is required, check your .env file'
// );
// invariant(
//   AVAILABLE_LANGUAGES,
//   'NEXT_PUBLIC_AVAILABLE_LANGUAGES is required, check your .env file'
// );

// const isMultilangEnable = ENABLE_MULTI_LANG && !!AVAILABLE_LANGUAGES;
const isMultilangEnable = false;

function generateLocales() {
  if (isMultilangEnable) {
    return AVAILABLE_LANGUAGES.split(',');
  }
  return [DEFAULT_LANGUAGE];
}

module.exports = {
  i18n: {
    defaultLocale: DEFAULT_LANGUAGE,
    locales: generateLocales(),
  },
  localePath: path.resolve('./public/locales'),
  reloadOnPrerender: process.env.NODE_ENV === 'development',
};