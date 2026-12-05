import { ExternalLink } from "lucide-react";

export default function FutureSimulationSection() {
  return (
    <section className="space-y-5">
      <h2 className="text-lg font-bold">
        <span className="mb-1 block text-xs font-normal text-gray-500">
          SIMULATION 01
        </span>
        将来の資産をシミュレーションしよう
      </h2>

      <p className="text-sm leading-relaxed">
        毎月の積立額、運用期間、想定利回りを設定することで、
        将来の資産額をシミュレーションできます。
        <br />
        積立額や運用期間を変えながら、 自分の生活や将来の目標に合った積立投資を
        イメージしてみましょう。
      </p>

      <div className="space-y-2">
        <h3 className="text-sm font-bold">おすすめのシミュレーションサイト</h3>

        <a
          href="https://www.fsa.go.jp/policy/nisa2/moneyplan_sim/index.html"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 text-sm font-medium
                     underline hover:text-theme-400"
        >
          金融庁：つみたてシミュレーター
          <ExternalLink size={14} />
        </a>

        <p className="text-xs text-gray-500 leading-relaxed">
          ※ シミュレーション結果は一定の利回りを仮定したものであり、
          将来の運用成果を保証するものではありません。
        </p>
      </div>
    </section>
  );
}
