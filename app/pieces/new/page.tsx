import { Suspense } from "react";
import type { Metadata } from "next";
import { socialMeta } from "../../../lib/social.mjs";
import PieceForm from "../../components/PieceForm";
import Disclaimer from "../../components/Disclaimer";

const TITLE = "テストピースを記録 — 窯ログ";
const DESCRIPTION =
  "自作釉薬のテストピースを記録します。配合・所見・結果・写真・棚位置を残せます。写真がなくても所見だけで保存できます。";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  // この経路自身の canonical と共有カードを指定する（ルートの指定を継承すると、
  // トップの重複として扱われ、共有してもトップの題名になる）。
  ...socialMeta({ path: "/pieces/new/", title: TITLE, description: DESCRIPTION }),
};

export default function NewPiecePage() {
  return (
    <>
      {/* useSearchParams は static export では Suspense 境界が要る。 */}
      <Suspense fallback={<LoadingShell />}>
        <PieceForm />
      </Suspense>
      <Disclaimer />
    </>
  );
}

function LoadingShell() {
  return (
    <main
      id="main"
      tabIndex={-1}
      className="section"
      style={{ maxWidth: 760 }}
      aria-busy="true"
    >
      <h1 className="t-h1">テストピースを記録</h1>
      <p className="muted t-small" style={{ marginTop: 16 }}>
        読み込んでいます…
      </p>
    </main>
  );
}
