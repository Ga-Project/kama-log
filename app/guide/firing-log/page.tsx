import type { Metadata } from "next";
import Link from "next/link";
import { absoluteUrl } from "../../../lib/site.mjs";
import { GUIDE_PATH, jsonLdScript } from "../../../lib/guide.mjs";
import {
  FIRING_FAQ,
  FIRING_HEADLINE,
  FIRING_ITEMS,
  FIRING_PATH,
  buildFiringJsonLd,
} from "../../../lib/firing-guide.mjs";
import Disclaimer from "../../components/Disclaimer";

const TITLE = "窯焼きログに残すこと — 温度の経過・雰囲気・棚位置";
const DESCRIPTION =
  "釉薬の焼成を再現するために、窯焼きのたびに残しておきたい項目をまとめたガイドです。温度の経過、酸化・還元の切り替え、最高温度の狙い、棚の位置の記録のしかたを説明します。";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: absoluteUrl(FIRING_PATH) },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: absoluteUrl(FIRING_PATH),
    type: "article",
    locale: "ja_JP",
    siteName: "窯ログ",
  },
  // 共有画像は用意していないので、大きな画像カードは指定しない。
  twitter: { card: "summary", title: TITLE, description: DESCRIPTION },
};

export default function FiringLogGuidePage() {
  const jsonLd = buildFiringJsonLd(absoluteUrl, DESCRIPTION);
  return (
    <>
      <main id="main" tabIndex={-1} className="section guide">
        <nav className="t-label guide__crumb" aria-label="パンくず">
          <Link href={GUIDE_PATH}>記録のつけ方</Link>
          <span aria-hidden="true"> / </span>
          <span aria-current="page">窯焼きログに残すこと</span>
        </nav>
        <h1 className="t-h1 guide__title">{FIRING_HEADLINE}</h1>
        <p className="guide__lead">
          同じ調合でも、焼くたびに結果が変わることがあります。原因を探すとき、手がかりになるのは焼成の記録です。ここでは、窯焼きのたびに何を残しておくとよいかを順に説明します。温度の数値は窯や素地によって変わるため、目安は示していません。
        </p>

        <nav className="guide__toc" aria-label="このページの内容">
          <ol>
            <li><a href="#why">焼成の記録が必要な理由</a></li>
            <li><a href="#items">残しておきたい項目</a></li>
            <li><a href="#curve">温度の経過の残し方</a></li>
            <li><a href="#shelf">棚の位置の残し方</a></li>
            <li><a href="#record">窯ログでの記録</a></li>
            <li><a href="#faq">よくある質問</a></li>
          </ol>
        </nav>

        <section id="why" className="guide__block">
          <h2 className="t-h2">焼成の記録が必要な理由</h2>
          <p>
            釉薬の結果は、調合だけで決まりません。温度の経過、雰囲気、窯のどこへ置いたかでも変わります。焼成の記録がないと、同じ調合の結果が違ったときに、焼成の違いが関わっているのかを確かめられません。ピースの記録と焼成の記録を結び付けて残すと、違った焼成同士を見比べて、違う点を探せます。
          </p>
        </section>

        <section id="items" className="guide__block">
          <h2 className="t-h2">残しておきたい項目</h2>
          <div className="guide__table">
            <table role="table" aria-label="焼成で残す項目">
              <thead role="rowgroup">
                <tr role="row">
                  <th scope="col" role="columnheader">項目</th>
                  <th scope="col" role="columnheader">残す内容</th>
                  <th scope="col" role="columnheader">ひとこと</th>
                </tr>
              </thead>
              <tbody role="rowgroup">
                {FIRING_ITEMS.map((i) => (
                  <tr key={i.name} role="row">
                    <th scope="row" role="rowheader">{i.name}</th>
                    <td role="cell" data-label="残す内容">{i.what}</td>
                    <td role="cell" data-label="ひとこと">{i.tip}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p>
            ピース側に残す項目は
            <Link href={GUIDE_PATH}>記録のつけ方</Link>
            にまとめています。
          </p>
        </section>

        <section id="curve" className="guide__block">
          <h2 className="t-h2">温度の経過の残し方</h2>
          <p>
            「点火から何分後に何℃」の組を、窯の表示を見たときに書き足していきます。点と点は直線でつながり、焼成の曲線になります。昇温が速い区間や、保持している区間は、曲線の傾きで分かります。
          </p>
          <p>
            雰囲気を途中で切り替えたときは、切り替えた点に「ここから 還元」のように印を付けます。曲線の下に雰囲気の帯が出るので、どの温度域で変えたかを後から読み取れます。
          </p>
        </section>

        <section id="shelf" className="guide__block">
          <h2 className="t-h2">棚の位置の残し方</h2>
          <p>
            窯に棚が何段あるかを焼成の記録に残し、ピースには置いた段の番号を付けます。1を最下段とします。同じ窯でも、上の段と下の段で温度や炎の当たり方が違うことがあるため、調合を比べたいピースは同じ段に置くのが基本です。
          </p>
        </section>

        <section id="record" className="guide__block">
          <h2 className="t-h2">窯ログでの記録</h2>
          <p>
            <Link href="/firings/">焼成の記録</Link>
            の画面で、日付・棚の段数・温度の経過・雰囲気を残せます。ピースは
            <Link href="/pieces/new/">テストピースを記録</Link>
            の画面で焼成を選んで結び付けます。ピースの作り方は
            <Link href="/guide/test-tile/">テストピースを作る前に決めること</Link>
            で説明しています。
          </p>
        </section>

        <section id="faq" className="guide__block">
          <h2 className="t-h2">よくある質問</h2>
          <dl className="guide__faq">
            {FIRING_FAQ.map((f) => (
              <div key={f.q} className="guide__faq-item">
                <dt className="t-h3">{f.q}</dt>
                <dd>{f.a}</dd>
              </div>
            ))}
          </dl>
        </section>

        <div className="row-gap guide__cta">
          <Link className="btn btn--primary" href="/firings/">
            焼成を記録する
          </Link>
          <Link className="btn btn--secondary" href={GUIDE_PATH}>
            記録のつけ方へ戻る
          </Link>
        </div>

        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: jsonLdScript(jsonLd) }}
        />
      </main>
      <Disclaimer />
    </>
  );
}
