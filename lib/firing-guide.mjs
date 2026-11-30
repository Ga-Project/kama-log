// firing-guide.mjs — 「窯焼きログに残すこと」ページ（/guide/firing-log/）の内容と構造化データ。
//
// 画面の FAQ と FAQPage JSON-LD を同じ配列から作る（guide.mjs と同じ方針）。

import { GUIDE_PATH, buildArticleJsonLd } from "./guide.mjs";

export const FIRING_PATH = "/guide/firing-log/";

/** 画面の h1 と Article.headline を同じ値にする。 */
export const FIRING_HEADLINE = "窯焼きログに残すこと — 温度・時刻・雰囲気・棚位置";

/** 焼成のたびに残す項目。画面の表と同じ配列。数値の目安は窯ごとに違うため断定しない。 */
export const FIRING_ITEMS = [
  {
    name: "焼成の日付と名前",
    what: "いつ焼いたか。「素焼き」「本焼」など。",
    tip: "同じ日に複数回焼かないなら日付だけでも探せる。名前は自分が見て分かる言葉にする。",
  },
  {
    name: "温度の経過",
    what: "何分後に何℃だったか。",
    tip: "一定の間隔で測るより、窯の表示を見た時刻をそのまま残すほうが続けやすい。点が少なくても、曲線は描ける。",
  },
  {
    name: "雰囲気の切り替え",
    what: "酸化・中性・還元のどれで焼いたか。",
    tip: "途中で変えたなら、変えた点の時刻と温度を印として残す。全体を通して1つなら、最初の点だけでよい。",
  },
  {
    name: "最高温度の狙い",
    what: "目標にした最高温度。",
    tip: "実際に届いた温度と並べて残すと、窯の癖が読み取れる。",
  },
  {
    name: "棚の段数と置いた位置",
    what: "窯に棚が何段あり、どの段へ置いたか。",
    tip: "1を最下段として番号で残す。比べたいピースは同じ段に置く。",
  },
];

/** よくある質問。画面と FAQPage JSON-LD の両方に使う。 */
export const FIRING_FAQ = [
  {
    q: "温度の記録は、どのくらいの間隔で取ればよいですか。",
    a: "決まった間隔はありません。窯の表示を確認したときの時刻と温度をそのまま残せば足ります。少ない点でも曲線は描け、点が増えるほど経過が細かく読み取れます。",
  },
  {
    q: "焼成中に雰囲気を切り替えた場合は、どう記録すればよいですか。",
    a: "切り替えた時点の温度の点に、その時点から変わる雰囲気を印として付けます。一度も切り替えていないなら、焼成全体の雰囲気を最初の点に付ければ十分です。",
  },
  {
    q: "実際の最高温度と、狙った温度が違っていたときはどうしますか。",
    a: "どちらも残してください。狙いは焼成の項目に、実際に届いた温度は温度の経過の最後の点に書けます。差が続くようなら、窯の癖として次の焼成の目安になります。",
  },
  {
    q: "棚が1段しかない窯でも、棚位置を記録する必要はありますか。",
    a: "段数が1なら、段の違いによる差は出ません。ただ、奥と手前のように同じ段の中の位置が結果に影響することもあるので、気づいたことは所見に書いておくと役に立ちます。",
  },
  {
    q: "同じ調合でも焼くたびに結果が変わるのは、なぜですか。",
    a: "焼成の温度の経過、雰囲気、棚の位置のどれかが違っている可能性があります。窯ログでは焼成の記録とピースの記録を結び付けて残せるので、結果が違った焼成同士を見比べて、違う点を探せます。",
  },
];

/**
 * 構造化データ（JSON-LD）。Article / BreadcrumbList / FAQPage。
 * @param {(path: string) => string} abs 絶対 URL を作る関数（basePath 込み）
 * @param {string} description ページの説明
 */
export function buildFiringJsonLd(abs, description) {
  return buildArticleJsonLd(abs, {
    headline: FIRING_HEADLINE,
    description,
    path: FIRING_PATH,
    modified: "2026-12-01",
    crumbs: [
      { name: "記録のつけ方", path: GUIDE_PATH },
      { name: "窯焼きログに残すこと", path: FIRING_PATH },
    ],
    faq: FIRING_FAQ,
  });
}
