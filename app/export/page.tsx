import type { Metadata } from "next";
import { socialMeta } from "../../lib/social.mjs";
import ExportView from "../components/ExportView";
import Disclaimer from "../components/Disclaimer";

const TITLE = "書き出し — 窯ログ";
const DESCRIPTION =
  "記録を CSV に書き出して保管します。端末の保存領域の使用状況も確認できます。";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  // この経路自身の canonical と共有カードを指定する（ルートの指定を継承すると、
  // トップの重複として扱われ、共有してもトップの題名になる）。
  ...socialMeta({ path: "/export/", title: TITLE, description: DESCRIPTION }),
};

export default function ExportPage() {
  return (
    <>
      <ExportView />
      <Disclaimer />
    </>
  );
}
