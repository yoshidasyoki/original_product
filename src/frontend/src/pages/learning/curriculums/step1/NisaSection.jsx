import { TriangleAlert } from "lucide-react";

import NisaProfitChart from "../../components/NisaProfitChart";

export default function NisaSection() {
  return (
    <section className="py-10 md:py-12">
      <h2 className="text-lg md:text-xl font-bold mb-6">NISAとは？</h2>

      <p className="text-sm md:text-base leading-relaxed">
        NISAとは、投資で得られた利益が非課税になる制度です。
        <br />
        通常、投資で得られた利益には約20%の税金がかかりますが、
        NISA口座では対象となる利益に税金がかかりません。
      </p>

      {/* ドーナツグラフ */}
      <NisaProfitChart />

      {/* 投資リスクについて */}
      <div className="max-w-3xl mx-auto px-2 sm:px-6">
        <h3 className="flex items-center gap-3 font-medium mb-3">
          <TriangleAlert size={20} className="shrink-0" aria-hidden="true" />
          投資にはリスクもあります
        </h3>

        <p className="text-sm md:text-base leading-relaxed">
          投資した商品の価格が下がり、元本割れすることもあります。
          NISAも利益を保証する制度ではありません。
          <br />
          生活に必要なお金を確保したうえで、 無理のない金額から始めましょう。
        </p>
      </div>
    </section>
  );
}
