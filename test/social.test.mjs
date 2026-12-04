// 共有カードの指定が全ページで欠けないことを確かめる。
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync, readdirSync } from "node:fs";
import { OG_IMAGE, socialMeta, buildAppJsonLd } from "../lib/social.mjs";
import { absoluteUrl } from "../lib/site.mjs";

const root = new URL("../", import.meta.url);

test("socialMeta は経路自身の URL と大きな画像カードを返す", () => {
  const m = socialMeta({ path: "/compare/", title: "t", description: "d" });
  assert.equal(m.alternates.canonical, absoluteUrl("/compare/"));
  assert.equal(m.openGraph.url, absoluteUrl("/compare/"));
  assert.equal(m.openGraph.type, "website");
  assert.equal(m.openGraph.images[0].url, absoluteUrl(OG_IMAGE.path));
  assert.equal(m.twitter.card, "summary_large_image");
  assert.equal(m.twitter.images[0].url, absoluteUrl(OG_IMAGE.path));
});

test("public/og.png の実寸は指定と一致する", () => {
  const png = readFileSync(new URL(`public${OG_IMAGE.path}`, root));
  assert.equal(png.toString("latin1", 1, 4), "PNG");
  assert.equal(png.readUInt32BE(16), OG_IMAGE.width);
  assert.equal(png.readUInt32BE(20), OG_IMAGE.height);
});

test("sitemap に載るすべてのページが socialMeta を通す（トップは layout が指定する）", () => {
  const pages = readdirSync(new URL("app/", root), { recursive: true })
    .map(String)
    .filter((p) => p.endsWith("page.tsx") && p !== "page.tsx");
  assert.equal(pages.length, 7);
  for (const p of pages) {
    const src = readFileSync(new URL(`app/${p}`, root), "utf8");
    assert.ok(src.includes("...socialMeta({"), p);
    assert.ok(!/\n\s+(openGraph|twitter):/.test(src), `${p} が個別指定で上書きしている`);
  }
  assert.ok(readFileSync(new URL("app/layout.tsx", root), "utf8").includes('...socialMeta({ path: "/"'));
});

test("トップの構造化データは無料のブラウザアプリを指す", () => {
  const ld = buildAppJsonLd("d");
  assert.equal(ld["@type"], "WebApplication");
  assert.equal(ld.url, absoluteUrl("/"));
  assert.equal(ld.offers.price, 0);
});
