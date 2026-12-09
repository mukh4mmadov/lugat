import fs from "node:fs";
import path from "node:path";
import { SOURCES, UNIVERSITIES } from "../../src/data/korea/universities.js";
import { IEQAS_GUIDE, REGIONS } from "../../src/data/korea/guide.js";

const SITE = "https://www.ktalim.uz";
const shell = fs.readFileSync("dist/index.html", "utf8");
const escape = (text) => String(text).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const clip = (text, length = 160) => (text.length > length ? `${text.slice(0, length - 1).replace(/\s+\S*$/, "")}…` : text);
const won = (value) => (value ? `₩${Math.round(value).toLocaleString("en-US")}` : null);
const STATUS = { certified: "IEQAS sertifikatlangan", scrutiny: "viza tekshiruvi kuchaytirilgan", none: "IEQAS sertifikatsiz" };
const KIND = { university: ["universitet", "universitetlar"], college: ["kollej", "kollejlar"], graduate: ["magistratura universiteti", "magistratura universitetlari"] };
const FOUNDING = { private: "xususiy", public: "davlat" };
const regionUz = (uni) => REGIONS[uni.region]?.uz || "";
const regionEn = (uni) => REGIONS[uni.region]?.en || "";
const json = (data) => `  <script type="application/ld+json">${JSON.stringify(data).replace(/</g, "\\u003c")}</script>\n`;

function page({ url, title, description, body, data }) {
  let html = shell
    .replace(/<title>[^<]*<\/title>/, `<title>${escape(title)}</title>`)
    .replace(/(<meta name="description" content=")[^"]*(")/, `$1${escape(description)}$2`)
    .replace(/(<meta property="og:title" content=")[^"]*(")/, `$1${escape(title)}$2`)
    .replace(/(<meta property="og:description" content=")[^"]*(")/, `$1${escape(description)}$2`)
    .replace(/(<meta property="og:url" content=")[^"]*(")/, `$1${url}$2`)
    .replace(/(<meta name="twitter:title" content=")[^"]*(")/, `$1${escape(title)}$2`)
    .replace(/(<meta name="twitter:description" content=")[^"]*(")/, `$1${escape(description)}$2`);
  html = html.replace(/<link rel="canonical"[^>]*>/, "");
  html = html.replace("</head>", `  <link rel="canonical" href="${url}" />\n${data ? json(data) : ""}  </head>`);
  html = html.replace(/<div id="root">([\s\S]*?)<!--\/splash--><\/div>/, (match, splash) => `<div id="root">${splash}<main style="max-width:720px;margin:0 auto;padding:24px;font-family:sans-serif;line-height:1.6">${body}</main></div>`);
  return html;
}

function write(route, html) {
  const file = path.join("dist", route, "index.html");
  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.writeFileSync(file, html);
}

const breadcrumb = (items) => ({
  "@type": "BreadcrumbList",
  itemListElement: items.map(([name, url], index) => ({ "@type": "ListItem", position: index + 1, name, item: url })),
});
const link = (uni) => `<a href="/korea/u/${uni.id}">${escape(uni.en ? `${uni.en} (${uni.ko})` : uni.ko)}</a>`;

const certified = UNIVERSITIES.filter((uni) => uni.ieqas.degree === "certified").length;
const byRegion = [
  ...Object.keys(REGIONS).map((region) => [REGIONS[region].uz, UNIVERSITIES.filter((uni) => uni.region === region)]),
  ["Boshqa", UNIVERSITIES.filter((uni) => !REGIONS[uni.region])],
].filter(([, list]) => list.length);
write(
  "korea",
  page({
    url: `${SITE}/korea`,
    title: "Koreyada o'qish: universitetlar, kontrakt, GKS, viza | K-TALIM",
    description: clip(`Koreyaning ${UNIVERSITIES.length} ta universiteti rasmiy kontrakt narxlari (KOSAF ${SOURCES.kosaf.date}), ${certified} ta IEQAS sertifikatlangan universitet, GKS stipendiyasi, D-2 va D-4 viza, AI qabul yordamchisi — o'zbek tilida.`),
    body: `<h1>Koreyada o'qish</h1><p>Koreya universitetlari ro'yxati: rasmiy kontrakt narxlari, IEQAS sertifikati, GKS stipendiyasi va viza bo'yicha qo'llanma.</p><h2>Mashhur universitetlar</h2><ul>${UNIVERSITIES.filter((uni) => uni.featured)
      .map((uni) => `<li>${link(uni)}</li>`)
      .join("")}</ul><h2>Barcha ${UNIVERSITIES.length} ta oliy ta'lim muassasasi, hududlar bo'yicha</h2>${byRegion
      .map(([region, list]) => `<h3>${escape(region)}</h3><p>${list.map(link).join(" · ")}</p>`)
      .join("")}`,
    data: { "@context": "https://schema.org", ...breadcrumb([["K-TALIM", `${SITE}/`], ["Koreyada o'qish", `${SITE}/korea`]]) },
  }),
);

for (const uni of UNIVERSITIES) {
  const url = `${SITE}/korea/u/${uni.id}`;
  const short = uni.en || uni.ko;
  const name = uni.en ? `${uni.en} (${uni.ko})` : uni.ko;
  const tuition = won(uni.tuition);
  const entrance = won(uni.entranceFee);
  const status = STATUS[uni.ieqas.degree] || STATUS.none;
  const [kind, kinds] = KIND[uni.kind] || ["oliy ta'lim muassasasi", "oliy ta'lim muassasalari"];
  const where = regionUz(uni);
  const intro = `${name} — Janubiy Koreya${where ? `ning ${where} hududidagi` : "dagi"} ${FOUNDING[uni.founding] ? `${FOUNDING[uni.founding]} ` : ""}${kind}.`;
  const ieqas =
    uni.ieqas.degree === "scrutiny" || uni.ieqas.language === "scrutiny"
      ? IEQAS_GUIDE.scrutiny.uz
      : uni.ieqas.excellent
        ? IEQAS_GUIDE.excellent.uz
        : uni.ieqas.degree === "certified" || uni.ieqas.language === "certified"
          ? IEQAS_GUIDE.certified.uz
          : "";
  const facts = [
    tuition && `<li>O'rtacha yillik kontrakt: <b>${tuition}</b> (manba: KOSAF, ${SOURCES.kosaf.date})</li>`,
    entrance && `<li>Kirish to'lovi: ${entrance}</li>`,
    `<li>Ta'lim dasturlari: ${status}</li>`,
    `<li>Til kursi: ${STATUS[uni.ieqas.language] || STATUS.none}</li>`,
    where && `<li>Hudud: ${escape(where)} (${escape(uni.region)})</li>`,
    uni.site && `<li>Rasmiy sayt: <a href="${escape(uni.site)}" rel="nofollow">${escape(uni.site.replace(/^https?:\/\//, ""))}</a></li>`,
  ].filter(Boolean);
  const neighbours = UNIVERSITIES.filter((other) => other.region === uni.region && other.id !== uni.id && other.kind === uni.kind).slice(0, 8);
  const description = clip(
    `${intro} ${tuition ? `O'rtacha yillik kontrakt ${tuition} (KOSAF ${SOURCES.kosaf.date}).` : ""} ${status}. TOPIK talablari, qabul vaqtlari va viza — o'zbek tilida.`.replace(/\s+/g, " "),
  );
  write(
    `korea/u/${uni.id}`,
    page({
      url,
      title: `${short}: kontrakt narxi, qabul, TOPIK | K-TALIM`,
      description,
      body: `<p><a href="/korea">Koreyada o'qish</a> › ${escape(short)}</p><h1>${escape(name)}</h1><p>${escape(intro)}</p><ul>${facts.join("")}</ul>${
        ieqas ? `<p>${escape(ieqas)} (manba: Adliya va Ta'lim vazirliklari, ${SOURCES.ieqas.date})</p>` : ""
      }<p>Sahifada TOPIK talablari, qabul vaqtlari, hujjatlar va suhbatga tayyorgarlik bo'limlari bor. Hujjat topshirishdan oldin ma'lumotni universitetning rasmiy saytida tekshiring.</p>${
        neighbours.length ? `<h2>${escape(where || "Shu hudud")}dagi boshqa ${kinds}</h2><p>${neighbours.map(link).join(" · ")}</p>` : ""
      }<p><a href="/korea">Barcha universitetlar</a> · <a href="/guides/topik">TOPIK nima</a> · <a href="/topik">TOPIK mock imtihon</a></p>`,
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
          breadcrumb([["K-TALIM", `${SITE}/`], ["Koreyada o'qish", `${SITE}/korea`], [short, url]]),
        ],
      },
    }),
  );
}

const sitemapPath = "dist/sitemap.xml";
const sitemap = fs.readFileSync(sitemapPath, "utf8").replace(/\s*<url><loc>[^<]*\/korea[^<]*<\/loc><\/url>/g, "");
const urls = [`${SITE}/korea`, ...UNIVERSITIES.map((uni) => `${SITE}/korea/u/${uni.id}`)].map((loc) => `  <url><loc>${loc}</loc></url>`).join("\n");
fs.writeFileSync(sitemapPath, sitemap.replace("</urlset>", `${urls}\n</urlset>`));
console.log(`Prerendered ${UNIVERSITIES.length + 1} Korea pages`);
