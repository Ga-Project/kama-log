// 書き出した HTML（out/）の共有指定を、公開先の固定値と突き合わせる。
// ソースの書き方ではなく成果物を見るので、経路の取り違えや後からの上書きも落ちる。
// 実行: NEXT_PUBLIC_BASE_PATH=/kama-log pnpm build のあとに pnpm verify:share
import { existsSync, readFileSync, readdirSync } from "node:fs";

import { OG_IMAGE } from "../lib/social.mjs";

const ROOT = "https://ga-project.github.io/kama-log";
const ROUTES = [
  "/",
  "/firings/",
  "/pieces/new/",
  "/compare/",
  "/export/",
  "/guide/",
  "/guide/test-tile/",
  "/guide/firing-log/",
];
const IMAGE = `${ROOT}/og.png`;

const out = new URL("../out/", import.meta.url);
const errors = [];

/** 開始タグを属性の連想配列にして列挙する。 */
function tags(html, name) {
  return [...html.matchAll(new RegExp(`<${name}\\s([^>]*?)/?>`, "g"))].map((m) =>
    Object.fromEntries([...m[1].matchAll(/([\w:-]+)="([^"]*)"/g)].map((a) => [a[1], a[2]])),
  );
}

function expectOne(route, label, found, want) {
  if (found.length !== 1 || found[0] !== want) {
    errors.push(`${route} ${label}: ${JSON.stringify(found)}（期待 ${want}）`);
  }
}

// 書き出されたページを数え上げる。一覧と sitemap の両方に入れ忘れたページもここで落ちる。
const pages = readdirSync(out, { recursive: true })
  .map(String)
  .filter((p) => p === "index.html" || p.endsWith("/index.html"))
  .map((p) => `/${p.slice(0, -"index.html".length)}`)
  .filter((r) => r !== "/404/" && r !== "/_not-found/")
  .sort();
if (JSON.stringify(pages) !== JSON.stringify([...ROUTES].sort())) {
  errors.push(`書き出されたページが一覧と違う: ${pages.join(" ")}`);
}

const sitemap = readFileSync(new URL("sitemap.xml", out), "utf8");
const listed = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]).sort();
const wanted = ROUTES.map((r) => `${ROOT}${r}`).sort();
if (JSON.stringify(listed) !== JSON.stringify(wanted)) {
  errors.push(`sitemap の経路が一覧と違う: ${listed.join(" ")}`);
}

for (const route of ROUTES) {
  const html = readFileSync(new URL(`.${route}index.html`, out), "utf8");
  const metas = tags(html, "meta");
  const meta = (key) => metas.filter((a) => (a.property ?? a.name) === key).map((a) => a.content);
  const url = `${ROOT}${route}`;
  expectOne(route, "canonical", tags(html, "link").filter((a) => a.rel === "canonical").map((a) => a.href), url);
  expectOne(route, "og:url", meta("og:url"), url);
  expectOne(route, "og:image", meta("og:image"), IMAGE);
  expectOne(route, "twitter:card", meta("twitter:card"), "summary_large_image");
  expectOne(route, "twitter:image", meta("twitter:image"), IMAGE);
  const title = /<title>([^<]*)<\/title>/.exec(html)?.[1];
  expectOne(route, "og:title", meta("og:title"), title);
  expectOne(route, "twitter:title", meta("twitter:title"), title);
  const description = meta("description")[0];
  if (!description) errors.push(`${route} description が無い`);
  expectOne(route, "og:description", meta("og:description"), description);
  expectOne(route, "twitter:description", meta("twitter:description"), description);
  expectOne(route, "og:image:alt", meta("og:image:alt"), OG_IMAGE.alt);
  expectOne(route, "twitter:image:alt", meta("twitter:image:alt"), OG_IMAGE.alt);
}

const home = readFileSync(new URL("index.html", out), "utf8");
const ld = [...home.matchAll(/<script type="application\/ld\+json">(.*?)<\/script>/gs)].map((m) => JSON.parse(m[1]));
const app = ld.filter((d) => d["@type"] === "WebApplication");
if (app.length !== 1 || app[0].url !== `${ROOT}/` || app[0].image !== IMAGE) {
  errors.push(`/ の構造化データが期待と違う: ${JSON.stringify(ld)}`);
}
if (!existsSync(new URL("og.png", out))) errors.push("out/og.png が無い");

if (errors.length) {
  console.error(errors.join("\n"));
  process.exit(1);
}
console.log(`verify-share: ${ROUTES.length} 経路の共有指定は公開先と一致`);
