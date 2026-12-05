import futureImage from "../../../../assets/images/learning/step3/future.svg";
import pastImage from "../../../../assets/images/learning/step3/past.svg";

const simulations = [
  {
    id: 1,
    number: "SIMULATION 01",
    title: "将来の資産形成",
    image: futureImage,
    subtitle: "将来どれくらい増える？",
    description: "一定の想定利回りをもとに、将来の資産額をイメージする。",
  },
  {
    id: 2,
    number: "SIMULATION 02",
    title: "実際の資産の値動き",
    image: pastImage,
    subtitle: "実際にはどのように変動する？",
    description: "過去の株価をもとに、価格変動や暴落時の資産の変化を体感する。",
  },
];

export default function IntroductionSection() {
  return (
    <section className="space-y-8">
      <div className="w-fit mx-auto mb-12">
        <p className="text-theme-700 font-bold text-sm">STEP03</p>
        <h1 className="text-2xl md:text-3xl font-medium mt-1">
          シミュレーションで将来の資産を予測しよう
        </h1>
      </div>

      <p className="text-sm leading-relaxed">
        積立投資を続けると、将来どれくらいの資産を形成できるのでしょうか。
        <br />
        このステップでは、2つのシミュレーションを通じて、
        積立投資による資産形成の可能性と、 投資に伴うリスクについて学びます。
      </p>

      <div className="space-y-5">
        <h2 className="text-xl font-bold">このセクションのゴール</h2>

        <div>
          <h3 className="font-bold mb-2">① 将来の資産形成をイメージする</h3>
          <p className="text-sm leading-relaxed">
            毎月の積立額や運用期間によって、
            将来の資産がどれくらいになるのかを把握しましょう。
          </p>
        </div>

        <div>
          <h3 className="font-bold mb-2">② 投資リスクを正しく理解する</h3>
          <p className="text-sm leading-relaxed">
            過去の株価の動きを通じて、暴落時の資産の変化や、
            長期投資における価格変動について理解しましょう。
          </p>
        </div>
      </div>

      <div>
        <p className="text-sm mb-4">
          以下の2つのシミュレーションを行い、
          資産形成への具体的なイメージをつかみましょう。
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {simulations.map((simulation) => (
            <div
              key={simulation.id}
              className="border border-gray-200 rounded-xl p-5 shadow-sm"
            >
              <p className="text-xs text-gray-500">{simulation.number}</p>

              <h3 className="font-bold mt-2">{simulation.title}</h3>

              <img
                src={simulation.image}
                alt={simulation.title}
                className="w-full my-5"
              />

              <h4 className="text-sm font-bold mb-2">{simulation.subtitle}</h4>

              <p className="text-sm text-gray-500 leading-relaxed">
                {simulation.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
