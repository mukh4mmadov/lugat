import fs from "node:fs";
import path from "node:path";
import { GRAMMAR } from "../src/data/grammar/index.js";
import { STORIES } from "../src/data/stories/index.js";
import { SPEAKING_TOPICS } from "../src/data/speakingTopics.js";
import { TOPIK_EXAMS, FREE_TOPIK_EXAMS } from "../src/data/topik/exams.js";
import { UNIVERSITIES } from "../src/data/korea/universities.js";
import { GUIDES } from "../src/data/guides.js";
import { GUIDES_RU } from "../src/data/guidesRu.js";
import { POPULAR_NAMES, POPULAR_NAMES_RU, toHangul } from "../src/lib/hangulName.js";
import uz from "../src/locales/uz.js";
import { PAPER_35_CONTENT } from "../src/data/topik/paper35Content.js";
import { PAPER_35_TRANSCRIPT } from "../src/data/topik/paper35Transcript.js";
import { PAPER_35_KEY_WORDS } from "../src/data/topik/paper35Vocab.js";
import { PAPER_64_CONTENT } from "../src/data/topik/paper64Content.js";
import { PAPER_64_TRANSCRIPT } from "../src/data/topik/paper64Transcript.js";
import { PAPER_II_64_CONTENT } from "../src/data/topik/paperII64Content.js";
import { PAPER_II_64_TRANSCRIPT } from "../src/data/topik/paperII64Transcript.js";

const SITE = "https://www.ktalim.uz";
const shell = fs.readFileSync("dist/index.html", "utf8");
// app.html is served for every route without its own prerendered page (login, search, practice modes,
// the 404 page). Before JavaScript runs they all look like the home page, so Search Console reported them
// as duplicates. noindex keeps them out of Google; every page meant for search is prerendered above.
fs.writeFileSync(
  "dist/app.html",
  shell
    .replace(/\s*<link rel="canonical"[^>]*>/, "")
    .replace(/\s*<meta property="og:url"[^>]*>/, "")
    .replace("</head>", `  <meta name="robots" content="noindex" />\n  </head>`),
);

const escape = (text) => String(text ?? "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const clip = (text, length) => (text.length > length ? `${text.slice(0, length - 1).replace(/\s+\S*$/, "")}…` : text);
const plain = (text) => String(text ?? "").replace(/\s+/g, " ").trim();

const lessons = JSON.parse(fs.readFileSync("data/vocab/decks.json", "utf8")).map((lesson) => ({
  ...lesson,
  topic: `${uz[lesson.category] || ""}${lesson.parts > 1 ? ` ${lesson.part}` : ""}`,
  words: JSON.parse(fs.readFileSync(`data/vocab/deck-${String(lesson.lesson).padStart(2, "0")}.json`, "utf8")),
}));
const courseName = (id) => uz[`courses.name.${id}`] || id;
const isPremiumStory = (story) => story.id.endsWith("-b");
const storyTopic = (story) => lessons[story.lesson - 1]?.topic || "";
const grammarName = (point) => (/[가-힣]/.test(point.title.uz) ? plain(point.title.uz) : `${point.pattern} — ${plain(point.title.uz)}`);
const LEVELS = { beginner: "boshlang'ich", intermediate: "o'rta", advanced: "yuqori" };

const learningResource = (url, name, description, extra = {}) => ({
  "@context": "https://schema.org",
  "@type": "LearningResource",
  name,
  description,
  url,
  inLanguage: ["ko", "uz"],
  educationalLevel: "Beginner",
  isAccessibleForFree: true,
  provider: { "@type": "Organization", name: "K-TALIM", url: SITE },
  ...extra,
});

// A share image per section (public/og), so a link posted in Telegram shows what the page is about.
const SHARE_IMAGES = [
  [/^\/ru\/guides\/([\w-]+)/, (match) => `guide-ru-${match[1]}`],
  [/^\/guides\/([\w-]+)/, (match) => `guide-${match[1]}`],
  [/^\/ru\/guides/, () => "guides-ru"],
  [/^\/koreyscha-ism/, () => "korean-name"],
  [/^\/ru\/koreyskoe-imya/, () => "korean-name-ru"],
  [/^\/guides/, () => "guides"],
  [/^\/ru\/topik/, () => "topik-ru"],
  [/^\/topik/, () => "topik"],
  [/^\/grammar/, () => "grammar"],
  [/^\/stories/, () => "stories"],
  [/^\/(courses|topic|units|study)/, () => "courses"],
];
function shareImage(url) {
  const path = url.slice(SITE.length);
  for (const [pattern, name] of SHARE_IMAGES) {
    const match = path.match(pattern);
    if (match && fs.existsSync(`public/og/${name(match)}.jpg`)) return `${SITE}/og/${name(match)}.jpg`;
  }
  return `${SITE}/og-image.jpg`;
}

function page({ url, title, description, body, data, lang = "uz", alternates }) {
  let html = shell
    .replace(/<html lang="[^"]*"/, `<html lang="${lang}"`)
    .replace(/(<meta property="og:locale" content=")[^"]*(")/, `$1${lang === "ru" ? "ru_RU" : "uz_UZ"}$2`)
    .replace(/<title>[^<]*<\/title>/, `<title>${escape(title)}</title>`)
    .replace(/(<meta name="description" content=")[^"]*(")/, `$1${escape(description)}$2`)
    .replace(/(<meta property="og:title" content=")[^"]*(")/, `$1${escape(title)}$2`)
    .replace(/(<meta property="og:description" content=")[^"]*(")/, `$1${escape(description)}$2`)
    .replace(/(<meta property="og:url" content=")[^"]*(")/, `$1${url}$2`)
    .replace(/(<meta name="twitter:title" content=")[^"]*(")/, `$1${escape(title)}$2`)
    .replace(/(<meta name="twitter:description" content=")[^"]*(")/, `$1${escape(description)}$2`)
    .replace(/<link rel="canonical"[^>]*>/, "")
    .replace(/(<meta (?:property="og:image"|name="twitter:image") content=")[^"]*(")/g, `$1${shareImage(url)}$2`);
  const json = data ? `  <script type="application/ld+json">${JSON.stringify(data).replace(/</g, "\\u003c")}</script>\n` : "";
  const links = alternates ? Object.entries(alternates).map(([code, href]) => `  <link rel="alternate" hreflang="${code}" href="${href}" />\n`).join("") : "";
  html = html.replace("</head>", `  <link rel="canonical" href="${url}" />\n${links}${json}  </head>`);
  return html.replace(/<div id="root">([\s\S]*?)<!--\/splash--><\/div>/, (match, splash) => `<div id="root">${splash}<main style="max-width:760px;margin:0 auto;padding:24px;font-family:sans-serif;line-height:1.6">${body}</main></div>`);
}

const written = [];
function write(route, html) {
  const file = path.join("dist", route, "index.html");
  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.writeFileSync(file, html);
  if (route) written.push(`${SITE}/${route}`);
}
const nav = `<p><a href="/">Bosh sahifa</a> · <a href="/courses">Darslar</a> · <a href="/grammar">Grammatika</a> · <a href="/stories">Hikoyalar</a> · <a href="/speaking">Gaplashish</a> · <a href="/topik">TOPIK</a> · <a href="/korea">Koreyada o'qish</a> · <a href="/guides">Qo'llanmalar</a> · <a href="/koreyscha-ism">Ismingiz koreyscha</a></p>`;

for (const lesson of lessons) {
  const url = `${SITE}/topic/${lesson.lesson}`;
  const sample = lesson.words.slice(0, 6).map((word) => `${word.korean} (${word.uzbek})`).join(", ");
  const description = clip(`Koreyscha so'zlar: ${lesson.topic}. ${lesson.words.length} ta so'z o'zbekcha tarjimasi va o'qilishi bilan: ${sample}. Kartochka, test va eshitish mashqlari.`, 160);
  const rows = lesson.words.map((word) => `<tr><td lang="ko">${escape(word.korean)}</td><td>${escape(word.romanization)}</td><td>${escape(word.uzbek)}</td></tr>`).join("");
  write(
    `topic/${lesson.lesson}`,
    page({
      url,
      title: `${lesson.topic} — koreyscha so'zlar | K-TALIM`,
      description,
      body: `${nav}<h1>Koreyscha so'zlar: ${escape(lesson.topic)}</h1><p>${lesson.words.length} ta so'z (${escape(courseName(lesson.course))}). Har bir so'zni kartochka, test, eshitish, yozish va diktant mashqlarida o'rganasiz, takrorlash jadvali esa unutilayotgan so'zlarni o'z vaqtida qaytaradi.</p><table><thead><tr><th>Koreyscha</th><th>O'qilishi</th><th>O'zbekcha</th></tr></thead><tbody>${rows}</tbody></table><p><a href="/topic/${lesson.lesson}/study">Mavzuni boshlash</a>${lesson.lesson < lessons.length ? ` · <a href="/topic/${lesson.lesson + 1}">${escape(lessons[lesson.lesson].topic)}</a>` : ""}</p>`,
      data: learningResource(url, `${lesson.topic}: koreyscha so'zlar`, description, { learningResourceType: "Vocabulary list", teaches: lesson.topic || "Korean vocabulary" }),
    }),
  );
}

write(
  "grammar",
  page({
    url: `${SITE}/grammar`,
    title: `Koreys tili grammatikasi o'zbek tilida — ${GRAMMAR.length} mavzu | K-TALIM`,
    description: `Koreys tili grammatikasi o'zbekcha tushuntirish bilan: ${GRAMMAR.length} ta mavzu, misollar, ko'p uchraydigan xatolar va mashqlar. AI gapingizni tekshirib beradi.`,
    body: `${nav}<h1>Koreys tili grammatikasi</h1><p>${GRAMMAR.length} ta mavzu, har biri o'zbekcha tushuntirish, misollar, ko'p uchraydigan xatolar va mashqlar bilan.</p><ul>${GRAMMAR.map((point) => `<li><a href="/grammar/${point.id}">${escape(grammarName(point))}</a> (TOPIK I)</li>`).join("")}</ul>`,
  }),
);
for (const point of GRAMMAR) {
  const url = `${SITE}/grammar/${point.id}`;
  const description = clip(`${grammarName(point)}. ${plain(point.explain.uz)}`, 160);
  const rules = (point.rules || []).map(([pattern, text]) => `<li><b lang="ko">${escape(pattern)}</b> — ${escape(text)}</li>`).join("");
  const examples = (point.examples || []).map(([korean, text]) => `<li><span lang="ko">${escape(korean)}</span> — ${escape(text)}</li>`).join("");
  const mistakes = (point.mistakes || []).map(([wrong, right, note]) => `<li>✗ <span lang="ko">${escape(wrong)}</span> → ✓ <span lang="ko">${escape(right)}</span> — ${escape(note?.uz)}</li>`).join("");
  write(
    `grammar/${point.id}`,
    page({
      url,
      title: `${grammarName(point)} | ${grammarName(point).length > 38 ? "" : "Koreys grammatikasi | "}K-TALIM`,
      description,
      body: `${nav}<h1>${escape(grammarName(point))}</h1><p>Qolip: <b lang="ko">${escape(point.pattern)}</b></p><p>${escape(point.explain.uz)}</p>${rules ? `<h2>Qoida</h2><ul>${rules}</ul>` : ""}${examples ? `<h2>Misollar</h2><ul>${examples}</ul>` : ""}${mistakes ? `<h2>Ko'p uchraydigan xatolar</h2><ul>${mistakes}</ul>` : ""}<p>${point.lesson ? `${point.lesson}-dars grammatikasi` : "TOPIK I grammatikasi"} · <a href="/grammar">Barcha mavzular</a></p>`,
      data: learningResource(url, grammarName(point), description, { learningResourceType: "Grammar explanation", teaches: point.pattern }),
    }),
  );
}

write(
  "stories",
  page({
    url: `${SITE}/stories`,
    title: "Koreyscha qisqa hikoyalar o'zbekcha tarjima bilan | K-TALIM",
    description: `${STORIES.length} ta koreyscha qisqa hikoya mavzu so'zlari bilan: har bir gap o'zbekcha tarjimasi bilan, so'zni bosib ma'nosini ko'rish va savollar.`,
    body: `${nav}<h1>Koreyscha qisqa hikoyalar</h1><p>Mavzu so'zlari va boshlang'ich grammatika bilan yozilgan qisqa hikoyalar. Har bir gapning o'zbekcha tarjimasi bor, so'zni bosib ma'nosini ko'rasiz, oxirida savollar bor.</p><ul>${STORIES.map((story) => `<li><a href="/stories/${story.id}">${escape(story.title.ko)} — ${escape(story.title.uz)}</a> (${story.lesson}-dars${isPremiumStory(story) ? ", Premium" : ""})</li>`).join("")}</ul>`,
  }),
);
for (const story of STORIES) {
  const url = `${SITE}/stories/${story.id}`;
  const premium = isPremiumStory(story);
  const shown = premium ? story.lines.slice(0, 2) : story.lines;
  const description = clip(`${story.title.ko} — ${story.title.uz}. ${storyTopic(story)} mavzusidagi koreyscha qisqa hikoya, har bir gap o'zbekcha tarjimasi bilan.`, 160);
  const lines = shown.map(([korean, text]) => `<p><span lang="ko">${escape(korean)}</span><br />${escape(text)}</p>`).join("");
  write(
    `stories/${story.id}`,
    page({
      url,
      title: `${story.title.ko} — ${story.title.uz} | Koreyscha hikoya | K-TALIM`,
      description,
      body: `${nav}<h1><span lang="ko">${escape(story.title.ko)}</span> — ${escape(story.title.uz)}</h1><p>${escape(storyTopic(story))} · so'zlar: <span lang="ko">${escape(story.words.join(", "))}</span></p>${lines}${premium ? "<p>Hikoyaning davomi Premium bilan ochiladi.</p>" : ""}<p><a href="/stories">Barcha hikoyalar</a></p>`,
      data: learningResource(url, `${story.title.ko} — ${story.title.uz}`, description, { learningResourceType: "Reading", isAccessibleForFree: !premium }),
    }),
  );
}

write(
  "speaking",
  page({
    url: `${SITE}/speaking`,
    title: "Koreyscha gaplashish mashqi — AI suhbatdosh va jonli qo'ng'iroq | K-TALIM",
    description: `Koreys tilida ovoz bilan gaplashing: AI suhbatdosh Friday ${SPEAKING_TOPICS.length} ta mavzuda siz bilan suhbatlashadi, boshqa o'quvchilar bilan jonli qo'ng'iroq ham bor.`,
    body: `${nav}<h1>Koreyscha gaplashish</h1><p>AI suhbatdosh Friday bilan koreys tilida ovoz orqali gaplashasiz: u savol beradi, javobingizni tinglaydi va davom ettiradi. Boshqa o'quvchilar bilan jonli qo'ng'iroq orqali ham mashq qilish mumkin.</p><h2>Mavzular</h2><ul>${SPEAKING_TOPICS.map((topic) => `<li><span lang="ko">${escape(topic.ko)}</span> — ${escape(topic.uz)} (${LEVELS[topic.level] || topic.level})</li>`).join("")}</ul>`,
  }),
);

const topik1 = TOPIK_EXAMS.filter((exam) => exam.level !== "TOPIK II");
const FREE_PAPERS = [
  ["35th", PAPER_35_CONTENT, PAPER_35_TRANSCRIPT],
  ["64th", PAPER_64_CONTENT, PAPER_64_TRANSCRIPT],
  ["t2-64", PAPER_II_64_CONTENT, PAPER_II_64_TRANSCRIPT],
]
  .map(([id, content, transcript]) => ({ exam: TOPIK_EXAMS.find((exam) => exam.id === id), content, transcript }))
  .filter(({ exam }) => exam);
const topik2 = TOPIK_EXAMS.filter((exam) => exam.level === "TOPIK II");
const numberList = (list) => {
  const numbers = list.map((exam) => exam.number).sort((a, b) => a - b);
  return numbers.length > 1 ? `${numbers.slice(0, -1).join(", ")} va ${numbers.at(-1)}-imtihonlar` : `${numbers[0]}-imtihon`;
};
const examList = numberList(topik1);
const examList2 = numberList(topik2);
const topik2Text = topik2.length
  ? `<h2>TOPIK II mock imtihon</h2><p>${topik2.length} ta haqiqiy TOPIK II varianti (${examList2}): tinglash (50 savol), yozish (51–54) va o'qish (50 savol), jami 300 ball. Yozma javoblaringizni AI baholaydi, rasmiy namunaviy javob bilan ham solishtirasiz.</p>`
  : "";
const topikAlternates = { uz: `${SITE}/topik`, ru: `${SITE}/ru/topik`, "x-default": `${SITE}/topik` };
write(
  "topik",
  page({
    alternates: topikAlternates,
    url: `${SITE}/topik`,
    title: "TOPIK I va II mock imtihon onlayn — tinglash, o'qish, yozish | K-TALIM",
    description: clip(`O'tgan yillardagi ${topik1.length} ta TOPIK I${topik2.length ? ` va ${topik2.length} ta TOPIK II` : ""} imtihoni onlayn: haqiqiy audio va vaqt bilan, ball, daraja va xatolarni AI o'zbekcha tushuntiradi.`, 160),
    body: `${nav}<h1>TOPIK I va II mock imtihonlari</h1><h2>TOPIK I</h2><p>${topik1.length} ta haqiqiy TOPIK I varianti (${examList}), har biri ${topik1[0].questions.length} savol: tinglash va o'qish. To'liq imtihonni vaqt bilan yoki har bir bo'limni alohida yeching. Oxirida ball, taxminiy daraja va AI xatolaringizni o'zbekcha tushuntiradi. Bepul imtihonlarning so'zlari alohida sahifada.</p>${topik2Text}<ul>${FREE_PAPERS.map(({ exam }) => `<li><a href="/topik/words/${exam.id}">${exam.level === "TOPIK II" ? "TOPIK II " : ""}${exam.number}-imtihon so'zlari</a></li>`).join("")}</ul><p><a href="/guides/topik">TOPIK nima va qanday topshiriladi</a></p>`,
  }),
);

const numbersRu = (list) => list.map((exam) => exam.number).sort((a, b) => a - b).join(", ");
write(
  "ru/topik",
  page({
    lang: "ru",
    alternates: topikAlternates,
    url: `${SITE}/ru/topik`,
    title: "Пробный TOPIK I и II онлайн — аудирование, чтение, письмо | K-TALIM",
    description: clip(`Пробные экзамены TOPIK I: ${topik1.length} настоящих вариантов по ${topik1[0].questions.length} вопросов${topik2.length ? `; TOPIK II: ${topik2.length} вариантов (аудирование, письмо, чтение)` : ""}. С таймером или по разделам, баллы, уровень и разбор ошибок с помощью ИИ.`, 160),
    body: `<p><a href="/">K-TALIM</a> · <a href="/ru/topik">TOPIK</a> · <a href="/ru/korea">Учёба в Корее</a></p><h1>Пробные экзамены TOPIK I и II</h1><h2>TOPIK I</h2><p>${topik1.length} настоящих вариантов TOPIK I (экзамены № ${numbersRu(topik1)}), в каждом ${topik1[0].questions.length} вопросов: аудирование и чтение. Решайте весь экзамен с таймером или каждый раздел отдельно. В конце — баллы, примерный уровень и разбор ошибок с помощью ИИ.</p>${
      topik2.length ? `<h2>TOPIK II</h2><p>${topik2.length} настоящих вариантов TOPIK II (экзамены № ${numbersRu(topik2)}): аудирование (50 вопросов), письмо (51–54) и чтение (50 вопросов), всего 300 баллов. Письменные ответы оценивает ИИ, их также можно сравнить с официальными образцами.</p>` : ""
    }`,
  }),
);

// Same matching as TopikWordsPage: which lesson words appear in the paper, and how often.
const ENDINGS = "(?:습니다|ㅂ니다|아요|어요|았|었|고|게|지|는|은|을|으)";
function paperText({ content, transcript }) {
  const parts = [...Object.values(transcript || {})];
  Object.values(content).forEach((question) => {
    parts.push(question.prompt, question.sharedText, question.stemText, ...(question.options || []).map((option) => option.text));
  });
  return parts.filter(Boolean).join("\n").replace(/<보\s?기>/g, "");
}
function wordsInPaper(text) {
  const seen = new Set();
  return lessons
    .flatMap((lesson) => lesson.words)
    .filter((word) => !seen.has(word.korean) && seen.add(word.korean))
    .map((word) => {
      const count = word.korean.split("/").map((form) => form.trim()).reduce((sum, form) => {
        const verb = /다$/.test(form);
        const stem = verb ? form.slice(0, -1) : form;
        if ([...stem].length < 2) {
          if (!verb || !stem) return sum;
          return sum + (text.match(new RegExp(`(?:^|[^가-힣])${stem}${ENDINGS}`, "g")) || []).length;
        }
        return sum + (text.split(stem).length - 1);
      }, 0);
      return { word, count };
    })
    .filter((entry) => entry.count > 0)
    .sort((a, b) => b.count - a.count);
}
for (const paper of FREE_PAPERS) {
  const { exam } = paper;
  const two = exam.level === "TOPIK II";
  const name = `${exam.number}-TOPIK ${two ? "II" : "I"}`;
  const url = `${SITE}/topik/words/${exam.id}`;
  const found = wordsInPaper(paperText(paper));
  const key = exam.id === "35th" ? PAPER_35_KEY_WORDS : [];
  const sample = (key.length ? key.map((word) => `${word.korean} (${word.uz})`) : found.map(({ word }) => `${word.korean} (${word.uzbek})`)).slice(0, 5).join(", ");
  const description = clip(`${name} imtihonida uchraydigan koreyscha so'zlar o'zbekcha tarjimasi bilan: ${sample}. ${found.length} ta so'z, necha marta uchragani bilan.`, 160);
  const keyRows = key.map((word) => `<tr><td lang="ko">${escape(word.korean)}</td><td>${escape(word.romanization)}</td><td>${escape(word.uz)}</td></tr>`).join("");
  const rows = found.map(({ word, count }) => `<tr><td lang="ko">${escape(word.korean)}</td><td>${escape(word.uzbek)}</td><td>${count}</td></tr>`).join("");
  write(
    `topik/words/${exam.id}`,
    page({
      url,
      title: `${name} imtihoni so'zlari — o'zbekcha tarjima | K-TALIM`,
      description,
      body: `${nav}<h1>${escape(uz[two ? "topikWords.title2" : "topikWords.title"].replace("{{number}}", exam.number))}</h1><p>${escape(uz["topikWords.subtitle"])}</p>${keyRows ? `<h2>${escape(uz["topikWords.keyTitle"])}</h2><table><tbody>${keyRows}</tbody></table>` : ""}<h2>Darslardagi so'zlar: ${found.length} ta</h2><table><thead><tr><th>Koreyscha</th><th>O'zbekcha</th><th>Necha marta</th></tr></thead><tbody>${rows}</tbody></table><p><a href="/topik">TOPIK mock imtihonlari</a> · <a href="/guides/topik">TOPIK nima</a></p>`,
      data: learningResource(url, `${name} imtihoni so'zlari`, description, { learningResourceType: "Vocabulary list", teaches: "TOPIK vocabulary", educationalLevel: two ? "Intermediate" : "Beginner" }),
    }),
  );
}

function guideBlock(block) {
  if (block.p) return `<p>${escape(block.p)}</p>`;
  if (block.list) return `<ul>${block.list.map((item) => `<li>${escape(item)}</li>`).join("")}</ul>`;
  if (block.links) return `<p>${block.links.map((link) => `<a href="${link.to}">${escape(link.label)}</a>`).join(" · ")}</p>`;
  const { head, rows, ko } = block.table;
  const cell = (text, index) => (index === ko ? `<td lang="ko">${escape(text)}</td>` : `<td>${escape(text)}</td>`);
  return `<table><thead><tr>${head.map((text) => `<th>${escape(text)}</th>`).join("")}</tr></thead><tbody>${rows.map((row) => `<tr>${row.map(cell).join("")}</tr>`).join("")}</tbody></table>`;
}
write(
  "guides",
  page({
    url: `${SITE}/guides`,
    alternates: { uz: `${SITE}/guides`, ru: `${SITE}/ru/guides`, "x-default": `${SITE}/guides` },
    title: "Koreys tili bo'yicha qo'llanmalar: alifbo, iboralar, K-drama so'zlari, TOPIK | K-TALIM",
    description: "Koreys tilini o'zbek tilida o'rganuvchilar uchun qo'llanmalar: Hangul alifbosi, iboralar, tabriklar, sevgi so'zlari, raqamlar, TOPIK, EPS-TOPIK va koreys tilidan milliy sertifikat.",
    body: `${nav}<h1>Koreys tili bo'yicha qo'llanmalar</h1><ul>${GUIDES.map((guide) => `<li><a href="/guides/${guide.slug}">${escape(guide.title)}</a> — ${escape(guide.description)}</li>`).join("")}</ul>`,
  }),
);
const ruSlugs = new Set(GUIDES_RU.map((guide) => guide.slug));
const guideAlternates = (slug) => ({ uz: `${SITE}/guides/${slug}`, ru: `${SITE}/ru/guides/${slug}`, "x-default": `${SITE}/guides/${slug}` });
for (const guide of GUIDES) {
  const url = `${SITE}/guides/${guide.slug}`;
  write(
    `guides/${guide.slug}`,
    page({
      url,
      alternates: ruSlugs.has(guide.slug) ? guideAlternates(guide.slug) : undefined,
      title: `${guide.title} | K-TALIM`,
      description: clip(guide.description, 160),
      body: `${nav}<article lang="uz"><h1>${escape(guide.title)}</h1><p>${escape(guide.intro)}</p>${guide.sections.map((section, index) => `<h2>${index + 1}. ${escape(section.heading)}</h2>${section.blocks.map(guideBlock).join("")}`).join("")}</article>`,
      data: { "@context": "https://schema.org", "@type": "Article", headline: guide.title, description: guide.description, url, inLanguage: "uz", author: { "@type": "Organization", name: "K-TALIM", url: SITE }, publisher: { "@type": "Organization", name: "K-TALIM", url: SITE } },
    }),
  );
}

const COURSES = ["basics", "everyday"];
const courseLessons = (id) => lessons.filter((lesson) => lesson.course === id);
const deckList = (list) => `<ul>${list.map((lesson) => `<li><a href="/topic/${lesson.lesson}">${escape(lesson.topic)}</a> — ${lesson.words.length} ta so'z</li>`).join("")}</ul>`;
const unitCount = (level) => JSON.parse(fs.readFileSync(`data/${level}/units.json`, "utf8")).length;
// Every word card on the site: topic words plus the TOPIK I and TOPIK II lists. A TOPIK entry that points
// to a topic word (lessonKey) is the same card, so it is counted once, as the app does.
const topikEntries = (level) =>
  fs.readdirSync(`data/${level}`).filter((file) => /^vocab-\d+\.json$/.test(file)).flatMap((file) => JSON.parse(fs.readFileSync(`data/${level}/${file}`, "utf8")));
const wordCards = new Set(lessons.flatMap((lesson) => lesson.words.map((word) => `${word.lesson}-${word.id}`)));
for (const [level, prefix] of [["topik1", "t1"], ["topik2", "t2"]]) for (const entry of topikEntries(level)) wordCards.add(entry.lessonKey || `${prefix}-${entry.id}`);
// Rounded down to the thousand, so the text stays true as words are added and never overstates.
const totalWordsLabel = `${Math.floor(wordCards.size / 1000)} 000 dan ortiq`;

write(
  "courses",
  page({
    url: `${SITE}/courses`,
    title: "Koreyscha so'zlar mavzular bo'yicha: salomlashish, oila, ovqat va boshqalar | K-TALIM",
    description: "Kundalik koreyscha so'zlarni mavzular bo'yicha o'rganing: o'zbekcha tarjima, o'qilishi va misol gap bilan. Aqlli takrorlash va mashqlar. TOPIK I va II lug'ati So'z yodlash bo'limida.",
    body: `${nav}<h1>Koreyscha so'zlar mavzular bo'yicha</h1><p>Har bir so'z o'qilishi, o'zbekcha tarjimasi va misol gap bilan. Bu bo'lim K-TALIM'dagi so'zlarning bir qismi: TOPIK I va TOPIK II lug'ati bilan birga saytda ${totalWordsLabel} so'z bor (<a href="/study">So'z yodlash</a>).</p>${COURSES.map((id) => `<h2><a href="/courses/${id}">${escape(courseName(id))}</a></h2><p>${escape(uz[`courses.desc.${id}`] || "")}</p>${deckList(courseLessons(id))}`).join("")}`,
  }),
);
for (const id of COURSES) {
  const list = courseLessons(id);
  write(
    `courses/${id}`,
    page({
      url: `${SITE}/courses/${id}`,
      title: `${courseName(id)}: koreyscha so'zlar mavzular bo'yicha | K-TALIM`,
      description: clip(`${courseName(id)}: ${uz[`courses.desc.${id}`] || ""}. Koreyscha so'zlar o'zbekcha tarjimasi, o'qilishi va misol gap bilan.`, 160),
      body: `${nav}<h1>${escape(courseName(id))}</h1><p>${escape(uz[`courses.desc.${id}`] || "")}.</p>${deckList(list)}<p><a href="/courses">Barcha kurslar</a></p>`,
    }),
  );
}

write(
  "study",
  page({
    url: `${SITE}/study`,
    title: "Koreyscha so'z yodlash: mavzular va TOPIK lug'ati | K-TALIM",
    description: clip(`Koreyscha so'zlarni mavzular, TOPIK I va TOPIK II lug'ati bo'yicha o'rganing: jami ${totalWordsLabel} so'z o'zbekcha tarjimasi bilan. Aqlli takrorlash va mashqlar.`, 160),
    body: `${nav}<h1>Koreyscha so'z yodlash</h1><p>${escape(uz["sets.subtitle"] || "")}</p><p>Jami ${totalWordsLabel} so'z: kundalik mavzular, TOPIK I va TOPIK II lug'ati.</p><h2>Mavzular</h2>${deckList(lessons)}<h2>TOPIK I lug'ati</h2><p>Boshlang'ich daraja so'zlari, ${unitCount("topik1")} ta unitga bo'lingan.</p><h2>TOPIK II lug'ati</h2><p>O'rta va yuqori daraja so'zlari, ${unitCount("topik2")} ta unitga bo'lingan.</p>`,
  }),
);

const PREMIUM_FEATURES = [["lessons", 1], ["anki", 1], ["grammarCourse", 1], ["topik35", 1], ["topikTypes", 1], ["topikPapers", 0], ["speaking", 0.5], ["ai", 0.5], ["aiReview", 0.5], ["stories", 0.5], ["grammarCheck", 0.5], ["korea", 0.5], ["freeze", 0]];
const freeMark = (value) => (value === 1 ? "bepul" : value ? "bepul (cheklangan), Premium'da kengroq" : "faqat Premium");
write(
  "premium",
  page({
    url: `${SITE}/premium`,
    title: "K-TALIM Premium — bepul va Premium imkoniyatlar | K-TALIM",
    description: clip(uz["premium.subtitle"] || "", 160),
    body: `${nav}<h1>${escape(uz["premium.title"])}</h1><p>${escape(uz["premium.subtitle"])}</p><h2>${escape(uz["premium.compareTitle"])}</h2><ul>${PREMIUM_FEATURES.map(([key, free]) => `<li>${escape(uz[`premium.f.${key}`])} — ${freeMark(free)}</li>`).join("")}</ul><p>${escape(uz["premium.billedMonthly"])}</p><h2>${escape(uz["premium.faqTitle"])}</h2>${[1, 2, 3, 4, 5].map((n) => `<h3>${escape(uz[`premium.faq${n}.q`])}</h3><p>${escape(String(uz[`premium.faq${n}.a`] || "").replaceAll("{{username}}", "mukh4mmadov"))}</p>`).join("")}`,
  }),
);

for (const [route, prefix, count] of [["privacy", "privacy", 13], ["terms", "terms", 14]]) {
  const sections = Array.from({ length: count }, (_, index) => `s${index + 1}`);
  const block = (text) => {
    const lines = String(text || "").split("\n").filter((line) => line.trim());
    const items = lines.filter((line) => line.startsWith("- ")).map((line) => `<li>${escape(line.slice(2))}</li>`).join("");
    return lines.filter((line) => !line.startsWith("- ")).map((line) => `<p>${escape(line)}</p>`).join("") + (items ? `<ul>${items}</ul>` : "");
  };
  write(
    route,
    page({
      url: `${SITE}/${route}`,
      title: `${uz[`${prefix}.title`]} | K-TALIM`,
      description: clip(plain(uz[`${prefix}.intro`]), 160),
      body: `<h1>${escape(uz[`${prefix}.title`])}</h1><p>${escape(uz[`${prefix}.lastUpdated`] || "")}</p><p>${escape(uz[`${prefix}.intro`])}</p>${sections.map((key) => `<h2>${escape(uz[`${prefix}.${key}.title`])}</h2>${block(uz[`${prefix}.${key}`])}`).join("")}`,
    }),
  );
}

write(
  "about",
  page({
    url: `${SITE}/about`,
    title: `${uz["about.metaTitle"]}`,
    description: clip(uz["about.lead"], 160),
    body: `${nav}<h1>${escape(uz["about.title"])}</h1><p>${escape(uz["about.lead"])}</p><h2>${escape(uz["about.whatTitle"])}</h2><ul>${[1, 2, 3, 4, 5].map((n) => `<li>${escape(uz[`about.what${n}`])}</li>`).join("")}</ul><h2>${escape(uz["about.whoTitle"])}</h2><p>${escape(uz["about.whoText"])}</p><h2>${escape(uz["about.freeTitle"])}</h2><p>${escape(uz["about.freeText"])}</p><h2>${escape(uz["about.contactTitle"])}</h2><p>${escape(uz["about.contactText"])} <a href="https://t.me/mukh4mmadov">Telegram: @mukh4mmadov</a> · <a href="mailto:omuhammadov467@gmail.com">omuhammadov467@gmail.com</a> · <a href="/feedback">${escape(uz["nav.feedback"])}</a></p>`,
  }),
);

const homeDescription ="Koreys tilini o'zbek tilida o'rganing: TOPIK imtihoniga tayyorgarlik, grammatika, so'zlar, AI ustoz va Koreyada o'qish bo'yicha qo'llanma.";
const home = page({
  url: `${SITE}/`,
  title: "Koreys tilini o'zbek tilida o'rganish — TOPIK, darslar, grammatika | K-TALIM",
  description: homeDescription,
  body: `<h1>K-TALIM — koreys tilini o'zbek tilida o'rganing</h1><p>${escape(homeDescription)}</p>
<h2><a href="/study">So'z yodlash: ${totalWordsLabel} so'z</a></h2><p>Kundalik mavzular hamda TOPIK I va TOPIK II lug'ati. Har bir so'z o'qilishi, o'zbekcha, inglizcha va ruscha tarjimasi hamda misol gap bilan. So'zlar aqlli takrorlash bilan yodlanadi: har bir so'z unuta boshlaganingizda qaytadi. Mashqlar: test, eshitish, yozish va diktant.</p>
<h2><a href="/grammar">Grammatika: ${GRAMMAR.length} mavzu</a></h2><p>O'zbekcha tushuntirish, misollar, ko'p uchraydigan xatolar va mashqlar. Gap tuzsangiz, AI uni tekshirib beradi.</p>
<h2><a href="/stories">Hikoyalar: ${STORIES.length} ta</a></h2><p>Darsdagi so'zlar bilan yozilgan qisqa hikoyalar, so'zni bosib tarjimasini ko'rish va savollar.</p>
<h2><a href="/speaking">Gaplashish</a></h2><p>AI suhbatdosh Friday bilan ${SPEAKING_TOPICS.length} ta mavzuda koreyscha ovozli suhbat va boshqa o'quvchilar bilan jonli qo'ng'iroq.</p>
<h2><a href="/topik">TOPIK I va II mock imtihonlari</a></h2><p>TOPIK I: ${examList}${topik2.length ? `; TOPIK II: ${topik2.length} ta variant` : ""}. Vaqt bilan to'liq imtihon yoki bo'limma-bo'lim, ball, daraja, har bir savolga izoh va savol turlari bo'yicha mashq.</p>
<h2>AI ustoz</h2><p>Koreys tili bo'yicha savollaringizga o'zbek tilida javob beradi.</p>
<h2><a href="/guides">Qo'llanmalar</a></h2><p>${GUIDES.map((guide) => `<a href="/guides/${guide.slug}">${escape(guide.title)}</a>`).join(" · ")}</p>
<h2><a href="/korea">Koreyada o'qish</a></h2><p>Koreya universitetlari, rasmiy kontrakt narxlari, GKS stipendiyasi va viza bo'yicha qo'llanma.</p>
<h2><a href="/leaderboard">XP, darajalar va ligalar</a></h2><p>Har kuni o'qish uchun XP, yutuqlar, haftalik liga va streak.</p>
<p>Boshlash bepul. <a href="/premium">Premium</a> qo'shimcha imkoniyatlar beradi.</p>`,
  data: {
    "@context": "https://schema.org",
    "@graph": [
      { "@type": "WebSite", name: "K-TALIM", url: `${SITE}/`, inLanguage: ["uz", "en", "ru"], description: homeDescription },
      { "@type": "Organization", name: "K-TALIM", url: `${SITE}/`, logo: `${SITE}/icons/k-talim-512.png` },
    ],
  },
});
write("", home);

const navRu = `<p><a href="/">K-TALIM</a> · <a href="/ru/guides">Руководства</a> · <a href="/ru/koreyskoe-imya">Имя по-корейски</a> · <a href="/ru/topik">TOPIK</a> · <a href="/ru/korea">Учёба в Корее</a></p>`;
write(
  "ru/guides",
  page({
    lang: "ru",
    url: `${SITE}/ru/guides`,
    alternates: { uz: `${SITE}/guides`, ru: `${SITE}/ru/guides`, "x-default": `${SITE}/guides` },
    title: "Корейский язык для начинающих: алфавит, фразы, слова из дорам, числа | K-TALIM",
    description: "Бесплатные руководства по корейскому языку на русском: алфавит, фразы, поздравления, слова о любви, корейская еда, числа, экзамены TOPIK и EPS-TOPIK.",
    body: `${navRu}<h1>Руководства по корейскому языку</h1><ul>${GUIDES_RU.map((guide) => `<li><a href="/ru/guides/${guide.slug}">${escape(guide.title)}</a> — ${escape(guide.description)}</li>`).join("")}</ul>`,
  }),
);
for (const guide of GUIDES_RU) {
  const url = `${SITE}/ru/guides/${guide.slug}`;
  write(
    `ru/guides/${guide.slug}`,
    page({
      lang: "ru",
      url,
      alternates: guideAlternates(guide.slug),
      title: `${guide.title} | K-TALIM`,
      description: clip(guide.description, 160),
      body: `${navRu}<article lang="ru"><h1>${escape(guide.title)}</h1><p>${escape(guide.intro)}</p>${guide.sections.map((section, index) => `<h2>${index + 1}. ${escape(section.heading)}</h2>${section.blocks.map(guideBlock).join("")}`).join("")}</article>`,
      data: { "@context": "https://schema.org", "@type": "Article", headline: guide.title, description: guide.description, url, inLanguage: "ru", author: { "@type": "Organization", name: "K-TALIM", url: SITE }, publisher: { "@type": "Organization", name: "K-TALIM", url: SITE } },
    }),
  );
}

const nameAlternates = { uz: `${SITE}/koreyscha-ism`, ru: `${SITE}/ru/koreyskoe-imya`, "x-default": `${SITE}/koreyscha-ism` };
const nameRows = (names) => `<table><tbody>${names.map((name) => `<tr><td>${escape(name)}</td><td lang="ko">${toHangul(name)}</td></tr>`).join("")}</tbody></table>`;
const nameTool = (url, name, description, lang) => ({ "@context": "https://schema.org", "@type": "WebApplication", name, description, url, inLanguage: lang, applicationCategory: "EducationalApplication", operatingSystem: "Any", isAccessibleForFree: true, offers: { "@type": "Offer", price: "0", priceCurrency: "UZS" } });
write(
  "koreyscha-ism",
  page({
    url: `${SITE}/koreyscha-ism`,
    alternates: nameAlternates,
    title: "Ismingiz koreyscha qanday yoziladi? Ismni koreys tilida yozish | K-TALIM",
    description: "Ismingizni yozing va u koreys harflarida (hangul) qanday yozilishini, o'qilishini va qaysi harflardan tuzilganini bilib oling. Mashhur o'zbek ismlari koreyscha.",
    body: `${nav}<h1>Ismingiz koreys tilida qanday yoziladi?</h1><p>Ismingizni yozing: u koreys harflarida (hangul) chiqadi, talaffuzini eshitasiz va qaysi harflardan tuzilganini ko'rasiz. Ism qanday o'qilsa, shunday yoziladi: koreyslar chet el ismlarini shu tartibda yozadi. Koreys tilida f, v, z va x tovushlari yo'q, ular eng yaqin harf bilan yoziladi.</p><h2>Mashhur o'zbek ismlari koreyscha</h2>${nameRows(POPULAR_NAMES)}<p><a href="/guides/hangul">Koreys alifbosini o'rganish</a> · <a href="/guides">Qo'llanmalar</a></p>`,
    data: nameTool(`${SITE}/koreyscha-ism`, "Ismingiz koreyscha", "Ismni koreys harflarida yozish va talaffuzini eshitish", "uz"),
  }),
);
write(
  "ru/koreyskoe-imya",
  page({
    lang: "ru",
    url: `${SITE}/ru/koreyskoe-imya`,
    alternates: nameAlternates,
    title: "Ваше имя на корейском: как написать имя хангылем | K-TALIM",
    description: "Напишите своё имя и узнайте, как оно пишется корейскими буквами (хангыль), как звучит и из каких букв состоит. Популярные русские и казахские имена по-корейски.",
    body: `${navRu}<h1>Как пишется ваше имя по-корейски?</h1><p>Напишите имя: оно появится корейскими буквами (хангыль), вы услышите произношение и увидите, из каких букв оно состоит. Имя пишется так, как звучит: так корейцы записывают иностранные имена. Звуков ф, в, з и х в корейском нет, поэтому они пишутся ближайшей буквой.</p><h2>Популярные имена по-корейски</h2>${nameRows(POPULAR_NAMES_RU)}<h2>Узбекские имена по-корейски</h2>${nameRows(POPULAR_NAMES.slice(0, 24))}<p><a href="/ru/guides/hangul">Корейский алфавит</a> · <a href="/ru/guides">Руководства</a></p>`,
    data: nameTool(`${SITE}/ru/koreyskoe-imya`, "Имя по-корейски", "Написать имя корейскими буквами и услышать произношение", "ru"),
  }),
);

// llms.txt is built from the same data as the pages, so AI search tools read current facts, not old counts.
{
  const examsOf = (level) => TOPIK_EXAMS.filter((exam) => exam.level === level);
  const freeExams = TOPIK_EXAMS.filter((exam) => FREE_TOPIK_EXAMS.includes(exam.id)).map((exam) => `${exam.level} ${exam.number}th`).join(", ");
  const kinds = UNIVERSITIES.reduce((counts, school) => ({ ...counts, [school.kind]: (counts[school.kind] || 0) + 1 }), {});
  const freeStories = STORIES.filter((story) => !isPremiumStory(story)).length;
  const wordsLabel = `${Math.floor(wordCards.size / 1000)},000+`;
  const text = `# K-TALIM

> K-TALIM (ktalim.uz) is a website for learning Korean in Uzbek, with Russian versions of key pages. Most content is free; a paid Premium plan adds more TOPIK papers, stories and higher daily AI limits. It covers the Korean alphabet (hangul), ${wordsLabel} words, ${GRAMMAR.length} grammar topics, ${TOPIK_EXAMS.length} past TOPIK I and II papers as mock exams, short stories, speaking practice with AI and with other learners, and a guide to studying at Korean universities.

Main language: Uzbek (uz). Russian pages live under /ru/. Some features (AI tutor, progress sync) need a free account; all pages listed here can be read without signing in. Counts below are generated from the site's data when the site is built.

## Start here

- [Learn Korean from zero](${SITE}/guides/learn-korean): step-by-step plan for beginners, in Uzbek
- [Korean alphabet (hangul)](${SITE}/guides/hangul): every letter with sound, in Uzbek
- [All guides](${SITE}/guides): ${GUIDES.length} guides in Uzbek (alphabet, greetings, phrases, numbers, politeness, family, food, dates, K-drama words, TOPIK, EPS-TOPIK, the national Korean language certificate and more)
- [Your name in Korean](${SITE}/koreyscha-ism): writes Uzbek names in hangul with audio

## Learning

- [Word study](${SITE}/study): ${wordsLabel} Korean words with Uzbek translation, in three parts: everyday topic words, the TOPIK I word list (beginner) and the TOPIK II word list (intermediate and advanced). Spaced repetition, flashcards, quizzes, listening, typing and dictation.
- [Vocabulary by topic](${SITE}/courses): everyday words grouped by topic (greetings, family, food, places and more), part of Word study
- [Korean grammar in Uzbek](${SITE}/grammar): ${GRAMMAR.length} topics from TOPIK I to TOPIK II level, with examples and common mistakes; AI checks your own sentences
- [Short stories](${SITE}/stories): ${STORIES.length} Korean stories with line-by-line Uzbek translation (${freeStories} free, the rest with Premium)
- [Speaking practice](${SITE}/speaking): voice conversation with the AI partner Friday on ${SPEAKING_TOPICS.length} topics, and live calls with other learners

## TOPIK exam

- [TOPIK mock exams](${SITE}/topik): ${TOPIK_EXAMS.length} past papers (${examsOf("TOPIK I").length} TOPIK I, ${examsOf("TOPIK II").length} TOPIK II) with original audio, timer, score, estimated level and explanations; AI grades TOPIK II writing. Free: ${freeExams}; the others need Premium.
- [TOPIK guide](${SITE}/guides/topik): levels, format, scoring and how to register, in Uzbek

## Studying in Korea

- [Korean universities](${SITE}/korea): ${UNIVERSITIES.length} schools (${kinds.university || 0} universities, ${kinds.college || 0} colleges, ${kinds.graduate || 0} graduate schools) with official tuition (KOSAF data), IEQAS status, GKS scholarship, D-2 and D-4 visas

## Russian

- [Корейский язык: руководства](${SITE}/ru/guides): ${GUIDES_RU.length} руководств: алфавит, приветствия, фразы, цифры, слова из дорам, TOPIK, EPS-TOPIK и другие
- [Ваше имя по-корейски](${SITE}/ru/koreyskoe-imya)
- [TOPIK на русском](${SITE}/ru/topik)
- [Учёба в Корее](${SITE}/ru/korea)

## Optional

- [Sitemap](${SITE}/sitemap.xml): all public pages
- [Privacy](${SITE}/privacy)
- [Terms](${SITE}/terms)
`;
  fs.writeFileSync("dist/llms.txt", text);
}

const sitemapPath = "dist/sitemap.xml";
const sections = /\s*<url><loc>[^<]*\/(grammar|stories|speaking|topik|study|lesson|topic|guides|courses|premium|about|privacy|terms|search|future-updates|koreyscha-ism|koreyskoe-imya)(\/[^<]*)?<\/loc><\/url>/g;
const sitemap = fs.readFileSync(sitemapPath, "utf8").replace(sections, "");
const urls = written.map((loc) => `  <url><loc>${loc}</loc></url>`).join("\n");
fs.writeFileSync(sitemapPath, sitemap.replace("</urlset>", `${urls}\n</urlset>`));
console.log(`Prerendered ${written.length + 1} learning pages and the home page`);
