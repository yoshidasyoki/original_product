import { Globe, TrendingUp, JapaneseYen, ArrowDown } from "lucide-react";

const selectionPoints = [
  {
    id: 1,
    icon: Globe,
    title: "投資対象",
    description: "どの国や企業に投資する商品なのか",
  },
  {
    id: 2,
    icon: TrendingUp,
    title: "リスクとリターン",
    description: "どの程度の価格変動を受け入れられるか",
  },
  {
    id: 3,
    icon: JapaneseYen,
    title: "手数料",
    description: "購入時や保有中にどれくらい費用がかかるか",
  },
];

const products = [
  {
    id: 1,
    category: "米国株式",
    name: "eMAXIS Slim 米国株式（S&P500）",
    description: "米国の主要企業に幅広く投資",
  },
  {
    id: 2,
    category: "全世界株式",
    name: "eMAXIS Slim 全世界株式（オール・カントリー）",
    description: "日本を含む世界各国の株式に分散投資",
  },
  {
    id: 3,
    category: "集中投資",
    name: "iFreeNEXT FANG+インデックス",
    description: "米国の大型テクノロジー関連企業などに集中投資",
  },
  {
    id: 4,
    category: "日本株式",
    name: "インデックスファンド・日経225",
    description: "日本を代表する225銘柄に投資",
  },
];

const investmentTargets = ["日本企業", "米国企業", "その他の国"];

export default function ProductSection() {
  return (
    <section>
      <h2 className="text-xl font-bold mb-6">② 投資商品の選択</h2>

      <h3 className="text-lg font-bold mb-3">
        投資商品はどうやって選べばいい？
      </h3>

      <p className="leading-relaxed">
        長期的な資産形成を目指すなら、投資信託が選択肢のひとつです。
        投資信託には、1つの商品で複数の企業や国に分散投資できるものがあります。
      </p>

      {/* 分散投資のイメージ */}
      <div className="max-w-md mx-auto my-10 flex flex-col items-center">
        <div className="border border-theme-700 rounded-lg px-8 py-3 text-theme-700">
          あなたのお金
        </div>

        <ArrowDown size={24} strokeWidth={1.5} className="text-theme-700" />

        <div className="bg-theme-700 text-white rounded-lg px-12 py-3">
          投資信託
        </div>

        {/* 分岐する線 */}
        <div className="w-px h-6 bg-theme-700" />

        <div className="w-full grid grid-cols-3">
          {investmentTargets.map((target, index) => (
            <div
              key={target}
              className="relative flex flex-col items-center px-1 sm:px-2"
            >
              {/* 横方向の接続線 */}
              <div
                className={`absolute top-0 border-t border-theme-700 ${
                  index === 0
                    ? "left-1/2 right-0"
                    : index === investmentTargets.length - 1
                      ? "left-0 right-1/2"
                      : "left-0 right-0"
                }`}
              />

              {/* 縦方向の接続線 */}
              <div className="w-px h-6 bg-theme-700" />

              <div className="w-full border border-gray-300 rounded-lg py-3 text-center text-xs sm:text-sm text-theme-700">
                {target}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* 商品を選ぶポイント */}
      <h3 className="text-lg font-bold mb-6">商品を選ぶ3つのポイント</h3>

      <div className="space-y-6 mb-10">
        {selectionPoints.map((point) => {
          const Icon = point.icon;

          return (
            <div key={point.id} className="flex items-center gap-5">
              <Icon
                size={26}
                strokeWidth={1.5}
                className="text-theme-700 shrink-0"
                aria-hidden="true"
              />

              <div>
                <h4 className="font-bold">{point.title}</h4>

                <p className="text-sm leading-relaxed">{point.description}</p>
              </div>
            </div>
          );
        })}
      </div>

      {/* 投資商品の紹介 */}
      <h3 className="text-lg font-bold mb-3">どんな投資商品がある？</h3>

      <p className="mb-5">代表的な投資信託の特徴を見てみましょう。</p>

      <div className="space-y-4">
        {products.map((product) => (
          <div
            key={product.id}
            className="border border-gray-300 rounded-lg px-5 py-4"
          >
            <p className="text-xs text-gray-500 mb-1">{product.category}</p>

            <h4 className="font-medium text-sm sm:text-base">{product.name}</h4>

            <p className="text-sm mt-1">{product.description}</p>
          </div>
        ))}
      </div>

      <p className="text-xs text-gray-500 leading-relaxed mt-4">
        ※ 掲載商品は一例です。特定の商品を推奨するものではありません。
      </p>

      <div className="mt-10">
        <h3 className="text-lg font-bold mb-3">投資を始める準備をしよう</h3>

        <p className="leading-relaxed">
          人気や過去の運用成績だけで判断せず、
          自分の目的やリスクに合った商品を選びましょう。
          無理のない金額から始めることが大切です。
        </p>
      </div>
    </section>
  );
}
