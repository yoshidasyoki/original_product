import savingsImage from "../../../../assets/images/learning/step1/piggy-bank.svg";
import investmentImage from "../../../../assets/images/learning/step1/accumilation.svg";

const items = [
  {
    id: 1,
    title: "貯金",
    subtitle: "お金を安全に保管する方法",
    image: savingsImage,
    bgColor: "bg-white",
    description:
      "貯金は元本が減りにくく、必要なときに使いやすいことが特徴です。",
  },
  {
    id: 2,
    title: "投資",
    subtitle: "お金を増やすことを目指す方法",
    image: investmentImage,
    bgColor: "bg-theme-100",
    description:
      "価格の変動によってお金が増える可能性がある一方、減る可能性もあります。",
  },
];

export default function SavingsSection() {
  return (
    <section className="py-10 md:py-12">
      <h2 className="text-lg md:text-xl font-bold mb-4">
        貯金と投資の違いとは？
      </h2>

      <p className="text-sm md:text-base leading-relaxed">
        貯金と投資は、どちらも将来に向けてお金を準備する方法ですが、
        それぞれ異なる特徴があります。
      </p>

      {/* 貯金と投資の比較 */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-8 mb-8">
        {items.map((item) => (
          <div
            key={item.id}
            className={`rounded-xl px-6 py-6 md:px-10 md:py-8 ${item.bgColor}`}
          >
            <div className="flex flex-col items-center text-center">
              <img
                src={item.image}
                alt=""
                className="h-24 w-44 object-contain mb-4"
              />

              <h3 className="text-lg font-medium mb-2">{item.title}</h3>

              <p className="text-sm md:text-base">{item.subtitle}</p>
            </div>

            <hr className="border-gray-300 my-6" />

            <p className="text-sm leading-relaxed">{item.description}</p>
          </div>
        ))}
      </div>

      <p className="text-sm md:text-base leading-relaxed">
        貯金と投資のどちらか一方を選ぶ必要はありません。
        <br />
        生活に必要なお金は貯金で確保し、
        当面使う予定のないお金を投資に回すなど、
        目的に応じて使い分けることが大切です。
      </p>
    </section>
  );
}
