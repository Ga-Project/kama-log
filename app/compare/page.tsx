import type { Metadata } from "next";
import { socialMeta } from "../../lib/social.mjs";
import CompareView from "../components/CompareView";
import Disclaimer from "../components/Disclaimer";

const TITLE = "同じ調合を並べて比べる — 窯ログ";
const DESCRIPTION =
  "同じ配合のテストピースを横一列に並べ、焼成条件と結果を見比べます。前回と変わった条件には印が付きます。";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  // この経路自身の canonical と共有カードを指定する（ルートの指定を継承すると、
  // トップの重複として扱われ、共有してもトップの題名になる）。
  ...socialMeta({ path: "/compare/", title: TITLE, description: DESCRIPTION }),
};

export default function ComparePage() {
  return (
    <>
      <CompareView />
      <Disclaimer />
    </>
  );
}
