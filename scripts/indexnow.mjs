// Tell Bing and Yandex (IndexNow) about pages after a deploy.
// node scripts/indexnow.mjs              -> every URL in the live sitemap
// node scripts/indexnow.mjs /topik /korea -> only these paths
import process from "node:process";

const SITE = "https://www.ktalim.uz";
const KEY = "5612f78065fee1e82fc1f05a33f09d33";

const paths = process.argv.slice(2);
const urls = paths.length
  ? paths.map((path) => new URL(path, SITE).href)
  : [...(await (await fetch(`${SITE}/sitemap.xml`)).text()).matchAll(/<loc>([^<]+)<\/loc>/g)].map((match) => match[1]);

for (const endpoint of ["https://api.indexnow.org/indexnow", "https://yandex.com/indexnow"]) {
  const response = await fetch(endpoint, {
    method: "POST",
    headers: { "Content-Type": "application/json; charset=utf-8" },
    body: JSON.stringify({ host: new URL(SITE).host, key: KEY, keyLocation: `${SITE}/${KEY}.txt`, urlList: urls.slice(0, 10000) }),
  });
  console.log(endpoint, response.status, `${urls.length} URLs`);
}
