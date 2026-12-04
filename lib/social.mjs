// social.mjs — 共有されたときの見え方（Open Graph / Twitter カード）の単一の出どころ。
//
// Next はページ側の openGraph / twitter をルートの指定へ丸ごと上書きする（中身は合成しない）。
// ページごとに手で書くと画像の指定が欠けるので、全ページがこの関数を通す。
import { absoluteUrl } from "./site.mjs";

export const SITE_NAME = "窯ログ";

/** public/og.png の寸法と代替テキスト。画像を作り直したら合わせる。 */
export const OG_IMAGE = {
  path: "/og.png",
  width: 1200,
  height: 630,
  alt: "窯ログ — 冷めた窯を、あとで読み返せるように。テストピースと窯焼きの記録ノート。窯の棚板に、A-01からA-04の色メモのテストピースが並んでいる",
};

/**
 * canonical・openGraph・twitter をまとめて返す。ページの metadata に展開して使う。
 * @param {{ path: string, title: string, description: string, type?: "website" | "article" }} page
 * @returns {import("next").Metadata}
 */
export function socialMeta({ path, title, description, type = "website" }) {
  const url = absoluteUrl(path);
  const image = {
    url: absoluteUrl(OG_IMAGE.path),
    width: OG_IMAGE.width,
    height: OG_IMAGE.height,
    alt: OG_IMAGE.alt,
  };
  return {
    alternates: { canonical: url },
    openGraph: { title, description, url, type, locale: "ja_JP", siteName: SITE_NAME, images: [image] },
    twitter: { card: "summary_large_image", title, description, images: [{ url: image.url, alt: image.alt }] },
  };
}

/**
 * トップページの構造化データ（無料のブラウザアプリであることを伝える）。
 * @param {string} description
 */
export function buildAppJsonLd(description) {
  return {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    name: SITE_NAME,
    url: absoluteUrl("/"),
    description,
    inLanguage: "ja",
    operatingSystem: "Web",
    applicationCategory: "LifestyleApplication",
    image: absoluteUrl(OG_IMAGE.path),
    offers: { "@type": "Offer", price: 0, priceCurrency: "JPY" },
  };
}
