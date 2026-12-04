import { Suspense } from "react";
import type { Metadata } from "next";
import { socialMeta } from "../../lib/social.mjs";
import FiringsView from "../components/FiringsView";
import Disclaimer from "../components/Disclaimer";

const TITLE = "焼成の記録 — 窯ログ";
const DESCRIPTION =
  "窯焼きの温度カーブ・酸化還元・棚位置を記録します。手で打った点がそのままカーブになります。";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  // この経路自身の canonical と共有カードを指定する（ルートの指定を継承すると、
  // トップの重複として扱われ、共有してもトップの題名になる）。
  ...socialMeta({ path: "/firings/", title: TITLE, description: DESCRIPTION }),
};

export default function FiringsPage() {
  return (
    <>
      <Suspense fallback={<LoadingShell />}>
        <FiringsView />
      </Suspense>
      <Disclaimer />
    </>
  );
}

function LoadingShell() {
  return (
    <main id="main" tabIndex={-1} className="section" aria-busy="true">
      <h1 className="t-h1">焼成</h1>
      <p className="muted t-small" style={{ marginTop: 16 }}>
        読み込んでいます…
      </p>
    </main>
  );
}
