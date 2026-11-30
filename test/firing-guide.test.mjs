import { test } from "node:test";
import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import { FIRING_FAQ, FIRING_HEADLINE, FIRING_ITEMS, FIRING_PATH, buildFiringJsonLd } from "../lib/firing-guide.mjs";
import { GUIDE_PATH, FAQ, jsonLdScript } from "../lib/guide.mjs";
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

test("入門ガイドの FAQ と同じ質問文を使わない", () => {
  const other = new Set(FAQ.map((f) => f.q));
  for (const f of FIRING_FAQ) assert.ok(!other.has(f.q), f.q);
});

test("アプリの入力欄は経過時間なので、時刻という語を使わない", () => {
  const all = read("../lib/firing-guide.mjs") + read("../app/guide/firing-log/page.tsx");
  assert.ok(!all.includes("時刻"));
});

test("内部リンク先が実在する", () => {
  const src = read("../app/guide/firing-log/page.tsx");
  for (const m of src.matchAll(/href="(\/[^"]*)"/g)) {
    const dir = m[1] === "/" ? "" : m[1].replace(/^\/|\/$/g, "");
    assert.ok(existsSync(new URL(`../app/${dir}/page.tsx`, import.meta.url)), m[1]);
  }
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
  for (const w of ["安全", "衛生", "毒", "健康", "食品", "有害", "鉛", "溶出", "必ず", "推奨", "危険", "最適"]) {
    assert.ok(!all.includes(w), w);
  }
  assert.ok(!/[\d０-９,]{3,6}\s*(℃|度)/.test(all), "温度の数値を断定しない");
});
