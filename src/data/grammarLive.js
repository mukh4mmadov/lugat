import { GRAMMAR, GRAMMAR_COURSES } from "./grammar";
import { allContent, originalContent, registerContent } from "../lib/contentOverrides";
import i18n, { onLanguageLoad } from "../lib/i18n";

registerContent("grammar", GRAMMAR, ...GRAMMAR_COURSES.map((course) => course.points));

const PACKS = {
  en: () => import("virtual:grammar-lang/en"),
  ru: () => import("virtual:grammar-lang/ru"),
};
const loading = {};
const loaded = new Set(["uz"]);

function fill(target, trail, value) {
  let node = target;
  for (let index = 0; index < trail.length - 1; index += 1) {
    node = node?.[trail[index]];
    if (node == null || typeof node !== "object") return;
  }
  const last = trail[trail.length - 1];
  if (node[last] === undefined) node[last] = value;
}

function mergePack(pack) {
  allContent("grammar").forEach((point) => {
    const parts = pack[point.id];
    if (!parts) return;
    [point, originalContent("grammar", point.id)].filter(Boolean).forEach((target) => parts.forEach(([trail, value]) => fill(target, trail, value)));
  });
}

export function loadGrammarLanguage(language) {
  if (loaded.has(language) || !PACKS[language]) return Promise.resolve();
  loading[language] ||= PACKS[language]()
    .then(({ default: pack }) => {
      mergePack(pack);
      loaded.add(language);
    })
    .catch(() => {
      delete loading[language];
    });
  return loading[language];
}

export const loadAllGrammarLanguages = () => Promise.all(Object.keys(PACKS).map(loadGrammarLanguage));

onLanguageLoad(loadGrammarLanguage);
loadGrammarLanguage(i18n.language);

export * from "./grammar";
