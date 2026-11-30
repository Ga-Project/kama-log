import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { FIRING_FAQ, FIRING_HEADLINE, FIRING_ITEMS, FIRING_PATH, buildFiringJsonLd } from "../lib/firing-guide.mjs";
import { GUIDE_PATH, jsonLdScript } from "../lib/guide.mjs";
import { absoluteUrl } from "../lib/site.mjs";

const abs = (p) => `https://example.test/kama-log${p}`;
const read = (p) => readFileSync(new URL(p, import.meta.url), "utf8");

test("パスは末尾スラッシュ付きで、ガイド配下にある", () => {
  assert.ok(FIRING_PATH.endsWith("/"));
  assert.ok(FIRING_PATH.startsWith(GUIDE_PATH));
  assert.ok(absoluteUrl(FIRING_PATH).endsWith("/guide/firing-log/"));
});

test("項目の表と FAQ に欠けた文章がなく、重複もない", () => {
  for (const i of FIRING_ITEMS) assert.ok(i.name && i.what && i.tip);
  for (const f of FIRING_FAQ) assert.ok(f.q && f.a);
  assert.equal(new Set(FIRING_FAQ.map((f) => f.q)).size, FIRING_FAQ.length);
});

test("JSON-LD の FAQ は画面の FAQ と同じ問答", () => {
  const faq = buildFiringJsonLd(abs, "d").find((x) => x["@type"] === "FAQPage");
  assert.equal(faq.mainEntity.length, FIRING_FAQ.length);
  faq.mainEntity.forEach((q, i) => {
    assert.equal(q.name, FIRING_FAQ[i].q);
    assert.equal(q.acceptedAnswer.text, FIRING_FAQ[i].a);
  });
});

test("Article の URL・見出しとパンくずが basePath 込みで正しい", () => {
  const ld = buildFiringJsonLd(abs, "d");
  assert.equal(ld[0].headline, FIRING_HEADLINE);
  assert.equal(ld[0].mainEntityOfPage, "https://example.test/kama-log/guide/firing-log/");
  const items = ld[1].itemListElement;
  assert.deepEqual(items.map((i) => i.position), [1, 2, 3]);
  assert.equal(items[1].item, "https://example.test/kama-log/guide/");
  assert.equal(items[2].item, ld[0].mainEntityOfPage);
  assert.ok(ld[0].dateModified >= ld[0].datePublished);
});

test("jsonLdScript は script を閉じる文字列を埋め込まない", () => {
  assert.ok(!jsonLdScript(buildFiringJsonLd(abs, "</script>")).includes("</script>"));
});

test("sitemap と /guide/ からのリンクがあり、戻りリンクもある", () => {
  assert.match(read("../app/sitemap.ts"), /^\s+FIRING_PATH,$/m);
  assert.ok(read("../app/guide/page.tsx").includes("href={FIRING_PATH}"));
  assert.ok(read("../app/guide/firing-log/page.tsx").includes("href={GUIDE_PATH}"));
});

test("目次の href と section の id が一致する", () => {
  const src = read("../app/guide/firing-log/page.tsx");
  const hrefs = [...src.matchAll(/href="#([a-z]+)"/g)].map((m) => m[1]);
  const ids = [...src.matchAll(/<section id="([a-z]+)"/g)].map((m) => m[1]);
  assert.ok(hrefs.length >= 6);
  assert.deepEqual(hrefs, ids);
});

test("和文の途中の半角スペースが入らない書き方になっている", () => {
  const src = read("../app/guide/firing-log/page.tsx");
  assert.ok(!/[^\x00-\x7f]\n\s+[^\x00-\x7f]/.test(src));
});

test("安全・衛生・効能に関する語と、温度の断定値を含めない", () => {
  const all = read("../lib/firing-guide.mjs") + read("../app/guide/firing-log/page.tsx");
  for (const w of ["安全", "衛生", "毒", "健康", "食品", "有害", "鉛", "溶出"]) {
    assert.ok(!all.includes(w), w);
  }
  assert.ok(!/\d{3,4}\s*℃/.test(all.replace(/何℃/g, "")), "温度の数値を断定しない");
});
