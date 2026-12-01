const goals = [
  {
    id: 1,
    title: "NISA口座を開設する",
    description:
      "NISAで投資するのに必要となる「NISA口座」の開設について勉強します。",
  },
  {
    id: 2,
    title: "投資商品を選ぶ",
    description:
      "どの商品を用いて資産運用するかを選び、実際に運用を開始できる状態を目指します。",
  },
];

export default function IntroductionSection() {
  return (
    <section>
      <div className="flex justify-center mb-12">
        <div>
          <p className="text-sm font-bold text-theme-700">STEP 04</p>

          <h1 className="text-2xl sm:text-3xl font-medium mt-2">
            投資を始める準備をしよう
          </h1>
        </div>
      </div>

      <p className="leading-relaxed mb-6">
        NISA口座の開設方法と投資商品の選び方を学び、
        資産形成を始める準備をしましょう。
      </p>

      <h2 className="text-lg font-medium mb-4">このセクションのゴール</h2>

      <div className="space-y-4">
        {goals.map((goal) => (
          <div key={goal.id}>
            <h3 className="flex items-center gap-2 font-bold mb-2">
              <span className="inline-flex items-center justify-center w-5 h-5 border border-current rounded-full text-sm">
                {goal.id}
              </span>
              {goal.title}
            </h3>

            <p className="text-sm leading-relaxed">{goal.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
