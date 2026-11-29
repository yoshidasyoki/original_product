import roadmapImage from "../../assets/images/home/roadmap-person.svg";

const steps = [
  {
    id: 1,
    title: "投資やNISAについての基礎知識を学びます",
    description:
      "投資って、NISAってそもそも何？という基本からやさしく解説します。",
  },
  {
    id: 2,
    title: "自分の積立可能額を把握します",
    description: "家計簿機能を使って、自分に合った積立額を確認できます。",
  },
  {
    id: 3,
    title: "投資シミュレーションで将来の資産を予測します",
    description:
      "将来の資産形成をシミュレーションし、過去の株価変動を通じて投資のリスクを学べます。",
  },
  {
    id: 4,
    title: "NISA口座開設と商品購入",
    description: "NISA口座の開設方法と、商品の選び方について紹介します。",
  },
];

export default function StepsSection() {
  return (
    <section className="py-10 md:py-16 px-4 md:px-6">
      <div className="w-full max-w-sm sm:max-w-xl md:max-w-2xl lg:max-w-4xl mx-auto">
        {/* セクションタイトル */}
        <h2 className="text-xl md:text-2xl font-bold text-center mb-10 md:mb-16 leading-relaxed">
          以下の
          <span className="text-theme-700 mx-1 md:mx-2">4ステップ</span>
          で
          <br className="md:hidden" />
          あなたもNISAデビュー！
        </h2>

        <div className="flex flex-col md:flex-row items-center md:items-end gap-8 md:gap-12">
          {/* ステップ一覧 */}
          <ol className="w-full md:flex-1">
            {steps.map((step, index) => (
              <li
                key={step.id}
                className="relative flex items-start gap-4 md:gap-6 pb-10 md:pb-14 last:pb-0"
              >
                {/* 番号をつなぐ縦線 */}
                {index !== steps.length - 1 && (
                  <div
                    className="absolute left-4 md:left-5 top-4 md:top-5 h-full w-px bg-theme-700"
                    aria-hidden="true"
                  />
                )}

                {/* ステップ番号 */}
                <span className="relative z-10 flex items-center justify-center w-8 h-8 md:w-10 md:h-10 shrink-0 border-2 rounded-full border-theme-700 bg-white text-theme-700 text-lg md:text-xl">
                  {index + 1}
                </span>

                {/* ステップ内容 */}
                <div className="pt-1">
                  <h3 className="text-base md:text-lg font-bold mb-2">
                    {step.title}
                  </h3>

                  <p className="text-sm leading-relaxed">{step.description}</p>
                </div>
              </li>
            ))}
          </ol>

          {/* イラスト */}
          <img
            src={roadmapImage}
            alt=""
            className="w-28 md:w-36 h-auto shrink-0"
          />
        </div>
      </div>
    </section>
  );
}
