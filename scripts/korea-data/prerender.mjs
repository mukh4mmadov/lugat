import fs from "node:fs";
import path from "node:path";
import { SOURCES, UNIVERSITIES } from "../../src/data/korea/universities.js";
import { IEQAS_GUIDE, REGIONS } from "../../src/data/korea/guide.js";

const SITE = "https://www.ktalim.uz";
const shell = fs.readFileSync("dist/index.html", "utf8");
const escape = (text) => String(text).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const clip = (text, length = 160) => (text.length > length ? `${text.slice(0, length - 1).replace(/\s+\S*$/, "")}…` : text);
const won = (value) => (value ? `₩${Math.round(value).toLocaleString("en-US")}` : null);
const regionEn = (uni) => REGIONS[uni.region]?.en || "";
const json = (data) => `  <script type="application/ld+json">${JSON.stringify(data).replace(/</g, "\\u003c")}</script>\n`;
const kosaf = SOURCES.kosaf.date;
const ieqasDate = SOURCES.ieqas.date;

// Every Korea page exists in Uzbek (the main address) and in Russian under /ru/.
const LANGS = {
  uz: {
    prefix: "",
    locale: "uz_UZ",
    status: { certified: "IEQAS sertifikatlangan", scrutiny: "viza tekshiruvi kuchaytirilgan", none: "IEQAS sertifikatsiz" },
    kind: { university: ["universitet", "universitetlar"], college: ["kollej", "kollejlar"], graduate: ["magistratura universiteti", "magistratura universitetlari"] },
    otherKind: ["oliy ta'lim muassasasi", "oliy ta'lim muassasalari"],
    founding: () => ({ private: "xususiy", public: "davlat" }),
    other: "Boshqa",
    hub: "Koreyada o'qish",
    hubTitle: "Koreyada o'qish: universitetlar, kontrakt, GKS, viza | K-TALIM",
    hubDescription: (certified) =>
      `Koreyaning ${UNIVERSITIES.length} ta universiteti rasmiy kontrakt narxlari (KOSAF ${kosaf}), ${certified} ta IEQAS sertifikatlangan universitet, GKS stipendiyasi, D-2 va D-4 viza, AI qabul yordamchisi — o'zbek tilida.`,
    hubIntro: "Koreya universitetlari ro'yxati: rasmiy kontrakt narxlari, IEQAS sertifikati, GKS stipendiyasi va viza bo'yicha qo'llanma.",
    featured: "Mashhur universitetlar",
    all: `Barcha ${UNIVERSITIES.length} ta oliy ta'lim muassasasi, hududlar bo'yicha`,
    intro: (name, where, founding, kind) => `${name} — Janubiy Koreya${where ? `ning ${where} hududidagi` : "dagi"} ${founding ? `${founding} ` : ""}${kind}.`,
    title: (short) => `${short}: kontrakt narxi, qabul, TOPIK | K-TALIM`,
    description: (intro, tuition, status) => `${intro} ${tuition ? `O'rtacha yillik kontrakt ${tuition} (KOSAF ${kosaf}).` : ""} ${status}. TOPIK talablari, qabul vaqtlari va viza — o'zbek tilida.`,
    facts: {
      tuition: (value) => `O'rtacha yillik kontrakt: <b>${value}</b> (manba: KOSAF, ${kosaf})`,
      entrance: "Kirish to'lovi",
      programs: "Ta'lim dasturlari",
      language: "Til kursi",
      region: "Hudud",
      site: "Rasmiy sayt",
    },
    ieqasSource: `manba: Adliya va Ta'lim vazirliklari, ${ieqasDate}`,
    note: "Sahifada TOPIK talablari, qabul vaqtlari, hujjatlar va suhbatga tayyorgarlik bo'limlari bor. Hujjat topshirishdan oldin ma'lumotni universitetning rasmiy saytida tekshiring.",
    neighbours: (where, kinds) => `${where || "Shu hudud"}dagi boshqa ${kinds}`,
    footer: `<a href="/korea">Barcha universitetlar</a> · <a href="/guides/topik">TOPIK nima</a> · <a href="/topik">TOPIK mock imtihon</a>`,
  },
  ru: {
    prefix: "/ru",
    locale: "ru_RU",
    status: { certified: "Сертификат IEQAS", scrutiny: "Усиленная проверка виз", none: "Без сертификата IEQAS" },
    kind: { university: ["университет", "университеты"], college: ["колледж", "колледжи"], graduate: ["магистерская школа", "магистерские школы"] },
    otherKind: ["вуз", "вузы"],
    founding: (kind) => (kind === "graduate" ? { private: "частная", public: "государственная" } : { private: "частный", public: "государственный" }),
    other: "Другие",
    hub: "Учёба в Корее",
    hubTitle: "Учёба в Корее: университеты, стоимость обучения, GKS, виза | K-TALIM",
    hubDescription: (certified) =>
      `Официальная стоимость обучения в ${UNIVERSITIES.length} вузах Кореи (KOSAF ${kosaf}), ${certified} вузов с сертификатом IEQAS, стипендия GKS, визы D-2 и D-4, ИИ-помощник по поступлению — на русском.`,
    hubIntro: "Список университетов Южной Кореи: официальная стоимость обучения, сертификат IEQAS, стипендия GKS и визы для иностранных студентов.",
    featured: "Популярные университеты",
    all: `Все ${UNIVERSITIES.length} вузов по регионам`,
    intro: (name, where, founding, kind) => `${name} — ${founding ? `${founding} ` : ""}${kind} в Южной Корее${where ? `, регион ${where}` : ""}.`,
    title: (short) => `${short}: стоимость обучения, поступление, TOPIK | K-TALIM`,
    description: (intro, tuition, status) => `${intro} ${tuition ? `Обучение: ${tuition} в год.` : ""} ${status}. Поступление и виза — на русском.`,
    facts: {
      tuition: (value) => `Средняя стоимость обучения в год: <b>${value}</b> (источник: KOSAF, ${kosaf})`,
      entrance: "Вступительный взнос",
      programs: "Программы обучения",
      language: "Языковые курсы",
      region: "Регион",
      site: "Официальный сайт",
    },
    ieqasSource: `источник: Министерство юстиции и Министерство образования Кореи, ${ieqasDate}`,
    note: "На странице — требования TOPIK, сроки приёма, документы и подготовка к собеседованию. Перед подачей документов проверьте информацию на официальном сайте университета.",
    neighbours: (where, kinds) => (where ? `Другие ${kinds} региона ${where}` : `Другие ${kinds} этого региона`),
    footer: `<a href="/ru/korea">Все университеты</a> · <a href="/ru/topik">Пробный TOPIK онлайн</a>`,
  },
};

function page({ lang, route, title, description, body, data }) {
  const L = LANGS[lang];
  const url = `${SITE}${L.prefix}/${route}`;
  const alternates = [
    ...Object.entries(LANGS).map(([code, other]) => `  <link rel="alternate" hreflang="${code}" href="${SITE}${other.prefix}/${route}" />\n`),
    `  <link rel="alternate" hreflang="x-default" href="${SITE}/${route}" />\n`,
  ].join("");
  let html = shell
    .replace(/<html lang="[^"]*"/, `<html lang="${lang}"`)
    .replace(/<title>[^<]*<\/title>/, `<title>${escape(title)}</title>`)
    .replace(/(<meta name="description" content=")[^"]*(")/, `$1${escape(description)}$2`)
    .replace(/(<meta property="og:title" content=")[^"]*(")/, `$1${escape(title)}$2`)
    .replace(/(<meta property="og:description" content=")[^"]*(")/, `$1${escape(description)}$2`)
    .replace(/(<meta property="og:url" content=")[^"]*(")/, `$1${url}$2`)
    .replace(/(<meta property="og:locale" content=")[^"]*(")/, `$1${L.locale}$2`)
    .replace(/(<meta name="twitter:title" content=")[^"]*(")/, `$1${escape(title)}$2`)
    .replace(/(<meta name="twitter:description" content=")[^"]*(")/, `$1${escape(description)}$2`)
    .replace(/(<meta (?:property="og:image"|name="twitter:image") content=")[^"]*(")/g, `$1${SITE}/og/${lang === "ru" ? "korea-ru" : "korea"}.jpg$2`);
  html = html.replace(/<link rel="canonical"[^>]*>/, "");
  html = html.replace("</head>", `  <link rel="canonical" href="${url}" />\n${alternates}${data ? json(data) : ""}  </head>`);
  html = html.replace(/<div id="root">([\s\S]*?)<!--\/splash--><\/div>/, (match, splash) => `<div id="root">${splash}<main style="max-width:720px;margin:0 auto;padding:24px;font-family:sans-serif;line-height:1.6">${body}</main></div>`);
  const file = path.join("dist", L.prefix, route, "index.html");
  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.writeFileSync(file, html);
  return url;
}

const breadcrumb = (items) => ({
  "@type": "BreadcrumbList",
  itemListElement: items.map(([name, url], index) => ({ "@type": "ListItem", position: index + 1, name, item: url })),
});
const certified = UNIVERSITIES.filter((uni) => uni.ieqas.degree === "certified").length;
const written = [];

for (const [lang, L] of Object.entries(LANGS)) {
  const region = (uni) => REGIONS[uni.region]?.[lang] || "";
  const link = (uni) => `<a href="${L.prefix}/korea/u/${uni.id}">${escape(uni.en ? `${uni.en} (${uni.ko})` : uni.ko)}</a>`;
  const hubUrl = `${SITE}${L.prefix}/korea`;
  const byRegion = [
    ...Object.keys(REGIONS).map((code) => [REGIONS[code][lang], UNIVERSITIES.filter((uni) => uni.region === code)]),
    [L.other, UNIVERSITIES.filter((uni) => !REGIONS[uni.region])],
  ].filter(([, list]) => list.length);

  written.push(
    page({
      lang,
      route: "korea",
      title: L.hubTitle,
      description: clip(L.hubDescription(certified)),
      body: `<h1>${L.hub}</h1><p>${L.hubIntro}</p><h2>${L.featured}</h2><ul>${UNIVERSITIES.filter((uni) => uni.featured)
        .map((uni) => `<li>${link(uni)}</li>`)
        .join("")}</ul><h2>${L.all}</h2>${byRegion.map(([name, list]) => `<h3>${escape(name)}</h3><p>${list.map(link).join(" · ")}</p>`).join("")}`,
      data: { "@context": "https://schema.org", ...breadcrumb([["K-TALIM", `${SITE}/`], [L.hub, hubUrl]]) },
    }),
  );

  for (const uni of UNIVERSITIES) {
    const url = `${SITE}${L.prefix}/korea/u/${uni.id}`;
    const short = uni.en || uni.ko;
    const name = uni.en ? `${uni.en} (${uni.ko})` : uni.ko;
    const tuition = won(uni.tuition);
    const entrance = won(uni.entranceFee);
    const status = L.status[uni.ieqas.degree] || L.status.none;
    const [kind, kinds] = L.kind[uni.kind] || L.otherKind;
    const where = region(uni);
    const intro = L.intro(name, where, L.founding(uni.kind)[uni.founding], kind);
    const ieqas =
      uni.ieqas.degree === "scrutiny" || uni.ieqas.language === "scrutiny"
        ? IEQAS_GUIDE.scrutiny[lang]
        : uni.ieqas.excellent
          ? IEQAS_GUIDE.excellent[lang]
          : uni.ieqas.degree === "certified" || uni.ieqas.language === "certified"
            ? IEQAS_GUIDE.certified[lang]
            : "";
    const facts = [
      tuition && `<li>${L.facts.tuition(tuition)}</li>`,
      entrance && `<li>${L.facts.entrance}: ${entrance}</li>`,
      `<li>${L.facts.programs}: ${status}</li>`,
      `<li>${L.facts.language}: ${L.status[uni.ieqas.language] || L.status.none}</li>`,
      where && `<li>${L.facts.region}: ${escape(where)} (${escape(uni.region)})</li>`,
      uni.site && `<li>${L.facts.site}: <a href="${escape(uni.site)}" rel="nofollow">${escape(uni.site.replace(/^https?:\/\//, ""))}</a></li>`,
    ].filter(Boolean);
    const neighbours = UNIVERSITIES.filter((other) => other.region === uni.region && other.id !== uni.id && other.kind === uni.kind).slice(0, 8);
    written.push(
      page({
        lang,
        route: `korea/u/${uni.id}`,
        title: L.title(short),
        description: clip(L.description(intro, tuition, status).replace(/\s+/g, " ")),
        body: `<p><a href="${L.prefix}/korea">${L.hub}</a> › ${escape(short)}</p><h1>${escape(name)}</h1><p>${escape(intro)}</p><ul>${facts.join("")}</ul>${
          ieqas ? `<p>${escape(ieqas)} (${L.ieqasSource})</p>` : ""
        }<p>${L.note}</p>${neighbours.length ? `<h2>${escape(L.neighbours(where, kinds))}</h2><p>${neighbours.map(link).join(" · ")}</p>` : ""}<p>${L.footer}</p>`,
        data: {
          "@context": "https://schema.org",
          "@graph": [
            {
              "@type": "CollegeOrUniversity",
              name: short,
              ...(uni.en ? { alternateName: uni.ko } : {}),
              ...(uni.site ? { url: uni.site } : {}),
              address: { "@type": "PostalAddress", ...(regionEn(uni) ? { addressRegion: regionEn(uni) } : {}), addressCountry: "KR" },
            },
            breadcrumb([["K-TALIM", `${SITE}/`], [L.hub, hubUrl], [short, url]]),
          ],
        },
      }),
    );
  }
}

const sitemapPath = "dist/sitemap.xml";
const sitemap = fs.readFileSync(sitemapPath, "utf8").replace(/\s*<url><loc>[^<]*\/korea[^<]*<\/loc><\/url>/g, "");
const urls = written.map((loc) => `  <url><loc>${loc}</loc></url>`).join("\n");
fs.writeFileSync(sitemapPath, sitemap.replace("</urlset>", `${urls}\n</urlset>`));
console.log(`Prerendered ${written.length} Korea pages (uz + ru)`);
