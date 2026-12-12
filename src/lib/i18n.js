import i18n from "i18next";
import { initReactI18next } from "react-i18next";

const LOADERS = {
  uz: () => import("../locales/uz.js"),
  en: () => import("../locales/en.js"),
  ru: () => import("../locales/ru.js"),
};

export const LANGUAGES = Object.keys(LOADERS);

const saved = typeof localStorage !== "undefined" ? localStorage.getItem("language") : null;
// Pages under /ru/ are the Russian versions of public pages, so the address decides the language.
const fromPath = typeof location !== "undefined" && /^\/ru(\/|$)/.test(location.pathname) ? "ru" : null;
const initial = fromPath || (LANGUAGES.includes(saved) ? saved : "uz");

i18n.use(initReactI18next).init({
  resources: {},
  partialBundledLanguages: true,
  lng: initial,
  fallbackLng: "uz",
  interpolation: { escapeValue: false },
  react: { useSuspense: false },
  pluralSeparator: "_",
  contextSeparator: "_",
});

const ORDINAL_SUFFIX = { one: "st", two: "nd", few: "rd", other: "th" };
const englishOrdinal = typeof Intl !== "undefined" && Intl.PluralRules ? new Intl.PluralRules("en", { type: "ordinal" }) : null;

i18n.services.formatter?.add("ordinal", (value, language) => {
  const number = Number(value);
  if (value === "" || value == null || !Number.isFinite(number) || !String(language).startsWith("en")) return value;
  return `${number}${ORDINAL_SUFFIX[englishOrdinal?.select(number)] || "th"}`;
});

let textOverrides = {};
const builtIn = {};

function applyOverrides(code) {
  if (!builtIn[code]) return;
  i18n.addResourceBundle(code, "translation", { ...builtIn[code], ...textOverrides[code] }, true, true);
}

export function setTextOverrides(overrides) {
  textOverrides = overrides || {};
  Object.keys(builtIn).forEach(applyOverrides);
}

const extraLoaders = [];

export function onLanguageLoad(loader) {
  extraLoaders.push(loader);
}

export async function loadLanguage(language) {
  const code = LOADERS[language] ? language : "uz";
  const extras = Promise.all(extraLoaders.map((loader) => Promise.resolve(loader(code)).catch(() => null)));
  if (!i18n.hasResourceBundle(code, "translation")) {
    const module = await LOADERS[code]();
    builtIn[code] = module.default;
    applyOverrides(code);
  }
  await extras;
  return code;
}

export const i18nReady = loadLanguage(initial);

export async function changeLanguage(language) {
  const code = await loadLanguage(language);
  return i18n.changeLanguage(code);
}

export default i18n;
