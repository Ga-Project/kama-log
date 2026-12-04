// 共有カードの部品の確認。全ページの指定は書き出し結果を scripts/verify-share.mjs が照合する。
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { OG_IMAGE, socialMeta, buildAppJsonLd } from "../lib/social.mjs";
import { absoluteUrl } from "../lib/site.mjs";

const root = new URL("../", import.meta.url);

test("socialMeta は経路自身の URL と大きな画像カードを返す", () => {
  const m = socialMeta({ path: "/compare/", title: "t", description: "d" });
  assert.equal(m.alternates.canonical, "https://ga-project.github.io/compare/");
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

test("トップの構造化データは無料のブラウザアプリを指す", () => {
  const ld = buildAppJsonLd("d");
  assert.equal(ld["@type"], "WebApplication");
  assert.equal(ld.url, absoluteUrl("/"));
  assert.equal(ld.offers.price, 0);
});
