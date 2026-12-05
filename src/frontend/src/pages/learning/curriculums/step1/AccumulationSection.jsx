import {
  Coins,
  Wallet,
  ChevronRight,
  Ellipsis,
  CircleCheck,
} from "lucide-react";

const examples = [
  {
    id: 1,
    period: "1ヶ月目",
    principal: "1万円",
    icon: Coins,
    separator: ChevronRight,
  },
  {
    id: 2,
    period: "2ヶ月目",
    principal: "2万円",
    icon: Coins,
    separator: Ellipsis,
  },
  {
    id: 3,
    period: "10年目",
    principal: "120万円！",
    icon: Wallet,
  },
];

const benefits = [
  "少額から無理なく始められる",
  "購入するタイミングを分散できる",
  "長期的な資産形成を目指せる",
];

export default function AccumulationSection() {
  return (
    <section className="py-10 md:py-12">
      <h2 className="text-lg md:text-xl font-bold mb-6">積立投資とは？</h2>

      <p className="text-sm md:text-base leading-relaxed">
        積立投資とは、毎月など決まったタイミングで、
        一定の金額を投資する方法です。
        <br />
        少額から始められるため、 まとまった資金がなくても資産形成を目指せます。
      </p>

      {/* 積立投資の例 */}
      <div className="mt-10 mb-12">
        <h3 className="text-center font-medium mb-6">
          例：毎月1万円を積み立てた場合
        </h3>

        <div className="flex flex-col sm:flex-row items-center gap-3">
          {examples.map((example) => {
            const Icon = example.icon;
            const Separator = example.separator;

            return (
              <div key={example.id} className="contents">
                <div
                  className="
                    w-full sm:flex-1
                    flex flex-col items-center gap-3
                    bg-gray-50 border border-gray-300
                    rounded-2xl px-4 py-5
                  "
                >
                  <span className="text-sm">{example.period}</span>

                  <Icon
                    size={42}
                    strokeWidth={1.8}
                    className="text-yellow-500"
                    aria-hidden="true"
                  />

                  <span className="text-sm">元本：{example.principal}</span>
                </div>

                {Separator && (
                  <Separator
                    size={24}
                    className="shrink-0 text-gray-400 rotate-90 sm:rotate-0"
                    aria-hidden="true"
                  />
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* 積立投資のメリット */}
      <div>
        <h3 className="font-bold mb-6">積立投資の3つのメリット</h3>

        <ul className="space-y-4">
          {benefits.map((benefit) => (
            <li key={benefit} className="flex items-center gap-3">
              <CircleCheck
                size={22}
                className="text-theme-700 shrink-0"
                aria-hidden="true"
              />

              <span className="text-sm md:text-base">{benefit}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
